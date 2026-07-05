// Application logic for HackQuest Dashboard

// Initialize Application State
const STATE = {
  search: "",
  status: "all",
  grad: "all",
  format: "all",
  selectedTags: new Set(),
  view: "card" // 'card' or 'timeline'
};

// Fallback logic to ensure dashboard functions as a perfect live demo 
// even if accessed years later. If current system date is past 2027, 
// we pin the time to July 5, 2026 (compilation date) for realistic display.
function getCurrentTime() {
  const deviceTime = new Date();
  if (deviceTime.getFullYear() > 2027) {
    return new Date('2026-07-05T19:51:57+05:30');
  }
  return deviceTime;
}

// Compute dynamic status of an event based on current time
function getEventStatus(event) {
  const now = getCurrentTime();
  const deadline = new Date(event.deadline);
  
  if (now > deadline) {
    return "closed";
  }
  return event.status; // Returns "open" or "upcoming"
}

// Format date into human-readable format
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Compute relative countdown string
function getCountdownData(event) {
  const now = getCurrentTime();
  const deadline = new Date(event.deadline);
  const status = getEventStatus(event);

  if (status === "closed") {
    return {
      text: `Closed on ${new Date(event.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`,
      class: "normal",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`
    };
  }

  const diffMs = deadline - now;
  const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHrs / 24);

  if (diffHrs < 24) {
    const mins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diffMs % (1000 * 60)) / 1000);
    return {
      text: `Closes in ${diffHrs}h ${mins}m ${secs}s`,
      class: "critical",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="pulse-icon"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`
    };
  } else if (diffDays < 7) {
    const remainingHrs = diffHrs % 24;
    return {
      text: `Ends in ${diffDays}d ${remainingHrs}h`,
      class: "soon",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`
    };
  } else {
    return {
      text: `Deadline: ${new Date(event.deadline).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`,
      class: "normal",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`
    };
  }
}

// Generate Google Calendar Link
function getGoogleCalendarUrl(event) {
  const deadline = new Date(event.deadline);
  // Start is set to 2 hours before deadline
  const start = new Date(deadline.getTime() - 2 * 60 * 60 * 1000);
  
  const formatTime = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  
  const dates = `${formatTime(start)}/${formatTime(deadline)}`;
  const text = encodeURIComponent(`[Deadline] ${event.name}`);
  const details = encodeURIComponent(`Hiring Event Details:\nOrganizer: ${event.organizer}\nTracks: ${event.tracks.join(', ')}\nPerks: ${event.perks.compensation}\n\nApply Link: ${event.applyLink}`);
  
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${dates}&details=${details}&sf=true&output=xml`;
}

// Trigger iCal (.ics) file download
function downloadIcsFile(event) {
  const deadline = new Date(event.deadline);
  const start = new Date(deadline.getTime() - 2 * 60 * 60 * 1000);
  
  const formatTime = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//HackQuest//Hiring Tracker//EN",
    "BEGIN:VEVENT",
    `UID:${event.id}@hackquest`,
    `DTSTAMP:${formatTime(getCurrentTime())}`,
    `DTSTART:${formatTime(start)}`,
    `DTEND:${formatTime(deadline)}`,
    `SUMMARY:[Deadline] ${event.name}`,
    `DESCRIPTION:Organizer: ${event.organizer}\\nPerks: ${event.perks.compensation}\\nApply Link: ${event.applyLink}`,
    `URL:${event.applyLink}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\n");
  
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${event.id}-deadline.ics`;
  link.click();
}

// Update counters on top of page
function updateStats() {
  let openCount = 0;
  let upcomingCount = 0;
  let closedCount = 0;

  EVENT_DATA.forEach(event => {
    const status = getEventStatus(event);
    if (status === "open") openCount++;
    else if (status === "upcoming") upcomingCount++;
    else if (status === "closed") closedCount++;
  });

  document.querySelector("#stat-all .stat-value").textContent = EVENT_DATA.length;
  document.querySelector("#stat-open .stat-value").textContent = openCount;
  document.querySelector("#stat-upcoming .stat-value").textContent = upcomingCount;
  document.querySelector("#stat-closed .stat-value").textContent = closedCount;
}

// Filter and Sort events list
function getFilteredEvents() {
  return EVENT_DATA.filter(event => {
    const status = getEventStatus(event);
    
    // Status Filter
    if (STATE.status !== "all" && status !== STATE.status) {
      return false;
    }

    // Graduation Year Filter
    if (STATE.grad !== "all") {
      const gradYearNum = parseInt(STATE.grad);
      if (!event.gradYears.includes(gradYearNum)) {
        return false;
      }
    }

    // Format Filter
    if (STATE.format !== "all" && event.format !== STATE.format) {
      return false;
    }

    // Specialization tags matching (matches ALL selected tags)
    if (STATE.selectedTags.size > 0) {
      for (let tag of STATE.selectedTags) {
        if (!event.tags.includes(tag)) {
          return false;
        }
      }
    }

    // Free search matching
    if (STATE.search.trim() !== "") {
      const term = STATE.search.toLowerCase();
      const matchName = event.name.toLowerCase().includes(term);
      const matchOrganizer = event.organizer.toLowerCase().includes(term);
      const matchTracks = event.tracks.some(track => track.toLowerCase().includes(term));
      const matchPerks = (event.perks.compensation + " " + event.perks.rewards).toLowerCase().includes(term);
      const matchNotes = event.notes.toLowerCase().includes(term);
      
      if (!matchName && !matchOrganizer && !matchTracks && !matchPerks && !matchNotes) {
        return false;
      }
    }

    return true;
  });
}

// Render Event Cards Grid
function renderGrid(events) {
  const container = document.getElementById("events-grid");
  container.innerHTML = "";

  if (events.length === 0) return;

  events.forEach(event => {
    const status = getEventStatus(event);
    const countdown = getCountdownData(event);
    
    const card = document.createElement("article");
    card.className = "event-card";
    card.setAttribute("data-id", event.id);

    // Build tracks markup
    const tracksHtml = event.tracks.map(t => `<span class="format-badge" style="background-color: rgba(6, 182, 212, 0.05); color: var(--accent); border: 1px solid rgba(6, 182, 212, 0.15);">${t}</span>`).join(" ");

    // Build process timeline
    const processHtml = event.process.map((p, idx) => `
      <li class="process-item">
        <span class="process-num">${idx + 1}.</span> <strong>${p.step}</strong>: ${p.detail}
      </li>
    `).join("");

    card.innerHTML = `
      <div class="card-header-meta">
        <span class="status-badge ${status}">${status}</span>
        <span class="format-badge">${event.format}</span>
      </div>
      
      <h3 class="event-title">${event.name}</h3>
      <div class="event-organizer">by ${event.organizer}</div>
      
      <div class="countdown-box ${countdown.class}">
        ${countdown.icon}
        <span class="countdown-text">${countdown.text}</span>
      </div>
      
      <div class="card-highlights">
        <div class="highlight-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
          <div>
            <span class="highlight-value">${event.tracks.join(" | ")}</span>
          </div>
        </div>
        <div class="highlight-row">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          <div>
            <span class="highlight-value" style="color: #34d399;">${event.perks.compensation}</span>
          </div>
        </div>
      </div>
      
      <!-- Accordion Section -->
      <div class="expandable-details">
        <div class="details-inner">
          <div>
            <h4 class="details-section-title">Registration Process</h4>
            <ol class="process-list">${processHtml}</ol>
          </div>
          <div>
            <h4 class="details-section-title">Additional Perks & Rewards</h4>
            <div class="perks-list">
              <div class="perk-item"><span class="perk-label">Prizes:</span> ${event.perks.rewards}</div>
              <div class="perk-item"><span class="perk-label">Other:</span> ${event.perks.other}</div>
            </div>
          </div>
          <div>
            <h4 class="details-section-title">Eligibility Criteria</h4>
            <p style="color: var(--text-secondary);">${event.eligibility}</p>
          </div>
          ${event.notes ? `<p style="font-style: italic; color: var(--text-muted); border-left: 2px solid var(--accent); padding-left: 0.5rem; margin-top: 0.25rem;">Note: ${event.notes}</p>` : ""}
        </div>
      </div>

      <div class="expand-toggle-bar">
        <span>Click card to toggle details</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
      </div>
      
      <div class="card-footer">
        <a href="${event.applyLink}" target="_blank" class="primary-btn" rel="noopener noreferrer">
          Apply Now
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
        
        <div class="calendar-btn-container">
          <button class="secondary-btn calendar-toggle-btn" title="Add to Calendar">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </button>
          
          <div class="calendar-popover">
            <button class="popover-item gcal-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>
              Google Calendar
            </button>
            <button class="popover-item ical-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              iCal File (.ics)
            </button>
          </div>
        </div>
      </div>
    `;

    // Interactive behaviors
    card.addEventListener("click", (e) => {
      // Ignore click if clicking link, button, or inside calendar popover
      if (e.target.closest("a") || e.target.closest("button") || e.target.closest(".calendar-popover")) {
        return;
      }
      toggleCardDetails(card);
    });

    // Calendar popover trigger
    const calToggle = card.querySelector(".calendar-toggle-btn");
    const popover = card.querySelector(".calendar-popover");
    
    calToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      // Close all other popovers
      document.querySelectorAll(".calendar-popover.show").forEach(p => {
        if (p !== popover) p.classList.remove("show");
      });
      popover.classList.toggle("show");
    });

    // Google Calendar hook
    card.querySelector(".gcal-btn").addEventListener("click", () => {
      window.open(getGoogleCalendarUrl(event), "_blank");
    });

    // iCal hook
    card.querySelector(".ical-btn").addEventListener("click", () => {
      downloadIcsFile(event);
    });

    container.appendChild(card);
  });
}

// Toggle accordion open/close on cards
function toggleCardDetails(cardElement) {
  const details = cardElement.querySelector(".expandable-details");
  const isExpanded = details.classList.contains("expanded");

  if (isExpanded) {
    details.classList.remove("expanded");
    cardElement.classList.remove("card-expanded");
  } else {
    details.classList.add("expanded");
    cardElement.classList.add("card-expanded");
  }
}

// Render Events Timeline sorted chronologically by deadline date
function renderTimeline(events) {
  const container = document.getElementById("events-timeline");
  container.innerHTML = "";

  if (events.length === 0) return;

  // Sort events chronologically by deadline date
  const sortedEvents = [...events].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  sortedEvents.forEach(event => {
    const status = getEventStatus(event);
    const deadlineDate = new Date(event.deadline);
    
    const friendlyDate = deadlineDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const item = document.createElement("div");
    item.className = "timeline-item";

    item.innerHTML = `
      <div class="timeline-marker ${status}"></div>
      <span class="timeline-date-tag">Deadline: ${friendlyDate} (${deadlineDate.toLocaleDateString('en-IN', { weekday: 'short' })})</span>
      
      <div class="timeline-content-row">
        <div class="timeline-details">
          <h3 class="timeline-title">
            ${event.name} 
            <span class="status-badge ${status}" style="font-size:0.6rem; padding: 0.15rem 0.4rem;">${status}</span>
          </h3>
          <div class="timeline-organizer">Organized by <strong>${event.organizer}</strong> • Format: ${event.format}</div>
          <div style="font-size: 0.8rem; margin-top: 0.5rem; color: var(--text-secondary);">
            <strong>Tracks:</strong> ${event.tracks.join(", ")}
          </div>
          <div style="font-size: 0.8rem; margin-top: 0.25rem; color: #34d399;">
            <strong>Perks:</strong> ${event.perks.compensation}
          </div>
        </div>
        
        <div class="timeline-actions">
          <a href="${event.applyLink}" target="_blank" class="timeline-btn-text" rel="noopener noreferrer">Apply Page</a>
          <button class="timeline-btn-text timeline-cal-link">Remind Me</button>
        </div>
      </div>
    `;

    // Timeline direct reminder (opens Google Calendar)
    item.querySelector(".timeline-cal-link").addEventListener("click", () => {
      window.open(getGoogleCalendarUrl(event), "_blank");
    });

    container.appendChild(item);
  });
}

// Master Render Router
function render() {
  const filtered = getFilteredEvents();
  
  // Show/Hide Empty State
  const emptyState = document.getElementById("empty-state");
  const gridContainer = document.getElementById("events-grid");
  const timelineContainer = document.getElementById("events-timeline");
  const resultsCount = document.getElementById("results-count-text");

  resultsCount.textContent = `Showing ${filtered.length} of ${EVENT_DATA.length} events`;

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    gridContainer.classList.add("hidden");
    timelineContainer.classList.add("hidden");
    return;
  } else {
    emptyState.classList.add("hidden");
  }

  if (STATE.view === "card") {
    gridContainer.classList.remove("hidden");
    timelineContainer.classList.add("hidden");
    renderGrid(filtered);
  } else {
    gridContainer.classList.add("hidden");
    timelineContainer.classList.remove("hidden");
    renderTimeline(filtered);
  }
}

// Set up UI Event listeners
function setupListeners() {
  // Free text search
  const searchInput = document.getElementById("search-input");
  searchInput.addEventListener("input", (e) => {
    STATE.search = e.target.value;
    render();
  });

  // Status pills filtering
  const statusBtns = document.querySelectorAll(".pill-btn");
  statusBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      statusBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      STATE.status = btn.getAttribute("data-status");
      render();
    });
  });

  // Graduation year selector
  const gradSelect = document.getElementById("grad-select");
  gradSelect.addEventListener("change", (e) => {
    STATE.grad = e.target.value;
    render();
  });

  // Format selector
  const formatSelect = document.getElementById("format-select");
  formatSelect.addEventListener("change", (e) => {
    STATE.format = e.target.value;
    render();
  });

  // Specialized Tag selection
  const tagBtns = document.querySelectorAll(".tag-checkbox-btn");
  tagBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const tagValue = btn.getAttribute("data-tag");
      
      if (STATE.selectedTags.has(tagValue)) {
        STATE.selectedTags.delete(tagValue);
        btn.classList.remove("active");
      } else {
        STATE.selectedTags.add(tagValue);
        btn.classList.add("active");
      }
      render();
    });
  });

  // Clear Filters
  const clearBtn = document.getElementById("clear-filters-btn");
  const resetEmptyBtn = document.getElementById("reset-empty-btn");
  
  const resetFilters = () => {
    STATE.search = "";
    STATE.status = "all";
    STATE.grad = "all";
    STATE.format = "all";
    STATE.selectedTags.clear();
    
    // Reset UI elements
    searchInput.value = "";
    gradSelect.value = "all";
    formatSelect.value = "all";
    
    statusBtns.forEach(b => {
      if (b.getAttribute("data-status") === "all") b.classList.add("active");
      else b.classList.remove("active");
    });

    tagBtns.forEach(b => b.classList.remove("active"));
    
    render();
  };

  clearBtn.addEventListener("click", resetFilters);
  resetEmptyBtn.addEventListener("click", resetFilters);

  // View Switchers
  const viewCardBtn = document.getElementById("view-card-btn");
  const viewTimelineBtn = document.getElementById("view-timeline-btn");

  viewCardBtn.addEventListener("click", () => {
    viewCardBtn.classList.add("active");
    viewTimelineBtn.classList.remove("active");
    STATE.view = "card";
    render();
  });

  viewTimelineBtn.addEventListener("click", () => {
    viewTimelineBtn.classList.add("active");
    viewCardBtn.classList.remove("active");
    STATE.view = "timeline";
    render();
  });

  // Global click event to close calendar popovers
  document.addEventListener("click", () => {
    document.querySelectorAll(".calendar-popover.show").forEach(pop => {
      pop.classList.remove("show");
    });
  });
}

// Running real-time relative countdown intervals
function startCountdownTicker() {
  setInterval(() => {
    // Only update countdown fields on visible grid cards to avoid rendering overhead
    if (STATE.view === "card") {
      const cards = document.querySelectorAll(".event-card");
      cards.forEach(card => {
        const id = card.getAttribute("data-id");
        const event = EVENT_DATA.find(e => e.id === id);
        if (event) {
          const countdown = getCountdownData(event);
          const textEl = card.querySelector(".countdown-text");
          const boxEl = card.querySelector(".countdown-box");
          
          if (textEl && boxEl) {
            textEl.textContent = countdown.text;
            
            // Sync color status changes dynamically
            boxEl.className = `countdown-box ${countdown.class}`;
            // If the SVG changed (from clock to close icon), re-render the icon
            if (!boxEl.innerHTML.includes(countdown.text)) {
              const svgEl = boxEl.querySelector("svg");
              if (svgEl) {
                const tempDiv = document.createElement("div");
                tempDiv.innerHTML = countdown.icon;
                boxEl.replaceChild(tempDiv.firstChild, svgEl);
              }
            }
          }
        }
      });
    }
  }, 1000);
}

// App Bootstrap
function init() {
  updateStats();
  setupListeners();
  render();
  startCountdownTicker();
}

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", init);
