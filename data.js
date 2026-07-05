// Database of IT Hiring Hackathons and Coding Competitions (July 2026 - July 2027)
const EVENT_DATA = [
  {
    id: "flipkart-grid-8",
    name: "Flipkart GRiD 8.0",
    organizer: "Flipkart",
    status: "open",
    deadline: "2026-07-07T23:55:00+05:30",
    applyLink: "https://flipkartearlycareers.hirepro.in/grid8.0.html",
    eligibility: "B.Tech/B.E./M.Tech/M.E./M.S./PhD (CS/IT/ECE/AI/DS/Cyber and allied branches), Graduation Years: 2027, 2028, 2029, 2030",
    gradYears: [2027, 2028, 2029, 2030],
    tracks: [
      "Software Development",
      "AI Engineering",
      "Data Science"
    ],
    format: "Hybrid",
    process: [
      { step: "Registration", detail: "Individual registration on HirePro portal by July 7, 2026." },
      { step: "Round 1: Screening", detail: "Evaluation based on academic profile and questionnaire." },
      { step: "Round 2: Online Coding", detail: "90-minute proctored online coding assessment testing DSA and logic." },
      { step: "Round 3: Case Study & Submission", detail: "Submit design and code for a real-world Flipkart business problem." },
      { step: "Round 4: National Finals", detail: "Held at Flipkart HQ, Bangalore. Top 48 candidates form teams of 4 for a live hackathon." }
    ],
    perks: {
      compensation: "Full-time SDE-1 offer (~₹32 LPA) or Internship (~₹1,00,000/month stipend)",
      rewards: "Electronic Gift Vouchers (EGVs) up to ₹1.5 Lakhs for top teams",
      other: "Direct mentorship, travel sponsorship for finalists, and participation certificates"
    },
    tags: ["Software Development", "AI/ML", "Data Science", "PPI/Internship", "High Perks"],
    prizePool: "₹1.5L+ in EGVs & ₹32 LPA Jobs",
    notes: "Closes in 2 days from compilation date. Choose between Software, AI, or Data Science tracks."
  },
  {
    id: "flipkart-gridlock-2",
    name: "Flipkart Gridlock Hackathon 2.0",
    organizer: "Flipkart, Bengaluru Traffic Police (BTP) & MapmyIndia",
    status: "closed",
    deadline: "2026-06-05T23:59:59+05:30",
    applyLink: "https://gridlock2point0.hackerearth.com/",
    eligibility: "Solo or Teams up to 4 members. Students & working professionals.",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["AI/ML for Traffic Congestion Classification", "Violation Detection", "Movement Pattern Analysis"],
    format: "Hybrid",
    process: [
      { step: "Online ML Challenge", detail: "Compete on HackerEarth leaderboard on urban mobility challenges." },
      { step: "Prototype Development", detail: "Build solutions using real BTP traffic data." },
      { step: "Onsite Finale", detail: "Present prototypes to Flipkart and Bengaluru Traffic Police leadership at Flipkart HQ." }
    ],
    perks: {
      compensation: "Exposure to leadership, networking opportunities",
      rewards: "₹5,000,000+ total prize pool",
      other: "Mentorship from top AI/ML experts and real-world impact on urban transit"
    },
    tags: ["AI/ML", "Data Science", "Prizes"],
    prizePool: "₹5,00,000+",
    notes: "Registration is closed for current phase. Keep an eye out for rolling/late entries or regional sub-challenges."
  },
  {
    id: "isro-bah-2026",
    name: "ISRO Bharatiya Antariksh Hackathon (BAH) 2026",
    organizer: "ISRO",
    status: "closed",
    deadline: "2026-07-01T23:59:59+05:30",
    applyLink: "http://hack2skill.com/event/bah2026/",
    eligibility: "UG/PG/PhD students in recognized Indian institutions. Working professionals not eligible.",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["AI/ML", "Satellite Imagery", "Climate Modelling", "Lunar Exploration", "Space Operations"],
    format: "Hybrid",
    process: [
      { step: "Registration & Idea Submission", detail: "Submit idea against 15 space-tech problem statements by July 1, 2026." },
      { step: "Explainer Sessions", detail: "Technical briefings held on June 15-16, 2026." },
      { step: "Shortlist Announcement", detail: "Selected teams announced on July 20, 2026." },
      { step: "Grand Finale", detail: "30-hour offline hackathon on August 6-7, 2026 at an ISRO venue." }
    ],
    perks: {
      compensation: "Possible ISRO Internship pathways",
      rewards: "National space-tech recognition on National Space Day (Aug 23)",
      other: "Direct mentorship from ISRO scientists, II AC train travel reimbursement for finalists"
    },
    tags: ["AI/ML", "PPI/Internship", "National Recognition"],
    prizePool: "Mentorship & Internships",
    notes: "Next edition (BAH 2027) expected to launch in June 2027. Track shortlisting results in mid-July."
  },
  {
    id: "adobe-hackathon",
    name: "Adobe India Hackathon 2027",
    organizer: "Adobe",
    status: "upcoming",
    deadline: "2027-06-30T23:59:00+05:30",
    applyLink: "https://www.adobe.com/careers.html",
    eligibility: "B.Tech/B.E./M.Tech/M.E. and dual-degree students in India, Graduation Years: 2027, 2028, 2029",
    gradYears: [2027, 2028, 2029],
    tracks: ["Open Innovation Challenge", "Intelligent PDF tools (Reimagining digital documents)"],
    format: "Hybrid",
    process: [
      { step: "Registration", detail: "Register on Adobe careers or Unstop (Expected June-July 2027)." },
      { step: "Round 1: Screening", detail: "1-hour MCQ test (DSA, Algorithms) + 1 coding question." },
      { step: "Round 2: Build & Connect", detail: "Establish team communication and architecture map." },
      { step: "Round 3: Prototype Development", detail: "Develop a working MVP of your proposed solution." },
      { step: "Round 4: Grand Finale", detail: "Pitch/demo to Adobe leadership at Adobe Noida HQ." }
    ],
    perks: {
      compensation: "PPI + Internship (₹1,00,000/month stipend) for top 50 participants",
      rewards: "MacBook Air (Winners) and iPad Air (Runners-up)",
      other: "Adobe Acrobat Pro licenses, free travel & lodging for finalists"
    },
    tags: ["Software Development", "PPI/Internship", "High Perks"],
    prizePool: "MacBook Airs, iPads & ₹1L/mo Stipends",
    notes: "Projected based on previous annual cycles. Check Unstop and Adobe Career pages monthly."
  },
  {
    id: "sih-2026",
    name: "Smart India Hackathon (SIH) 2026",
    organizer: "Ministry of Education Innovation Cell & AICTE",
    status: "upcoming",
    deadline: "2026-09-06T23:59:00+05:30",
    applyLink: "https://sih.gov.in/",
    eligibility: "Any college student from AICTE/UGC recognized Indian institutes. Minimum 1 female member per team of 6.",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["Software Edition", "Hardware Edition", "Agriculture, Health-Tech, Cyber, Smart Cities problem statements"],
    format: "Onsite",
    process: [
      { step: "College SPOC Registration", detail: "College SPOC registers on the official SIH portal." },
      { step: "Internal College Hackathon", detail: "College selects top 30 (+ 5 waiting) teams via local hackathon." },
      { step: "Idea Submission", detail: "Nominated teams submit ideas against specific Problem Statements by Sept 6, 2026." },
      { step: "Grand Finale", detail: "36-hour non-stop hackathon at various designated nodal centers across India." }
    ],
    perks: {
      compensation: "Direct pipeline to hiring by partner ministries/companies",
      rewards: "₹1,00,000 cash prize per winning team per problem statement",
      other: "National recognition, interactions with ministry officials, and high resume value"
    },
    tags: ["Software Development", "Prizes", "National Recognition"],
    prizePool: "₹1,00,000 per problem statement",
    notes: "World's largest open innovation hackathon. Ensure your college SPOC is active early."
  },
  {
    id: "tcs-codevita-14",
    name: "TCS CodeVita Season 14",
    organizer: "Tata Consultancy Services (TCS)",
    status: "upcoming",
    deadline: "2026-09-18T18:00:00+05:30",
    applyLink: "https://codevita.tcsapps.com/",
    eligibility: "Science & Engineering students graduating in 2027, 2028, 2029, or 2030.",
    gradYears: [2027, 2028, 2029, 2030],
    tracks: ["Competitive Programming / DSA"],
    format: "Online",
    process: [
      { step: "Registration", detail: "Register on TCS CodeVita platform. Starts around Aug-Sept 2026." },
      { step: "Round 1: Pre-Qualifier", detail: "24-hour window, solve 6 coding problems (Individual)." },
      { step: "Round 2: Qualifier", detail: "6-hour intensive round for Round 1 clearers." },
      { step: "Round 3: Grand Finale", detail: "Onsite global finale for top performers worldwide." }
    ],
    perks: {
      compensation: "Direct interview calls for TCS Digital (~₹7 LPA) & Ninja (~₹3.6 LPA) roles",
      rewards: "Top prize of $20,000 (~₹17 Lakhs) for global winner",
      other: "Guinness World Record recognition for competing in the largest programming contest"
    },
    tags: ["Competitive Programming", "Prizes", "PPI/Internship"],
    prizePool: "Up to $20,000 (~₹17 Lakhs)",
    notes: "Individual contest. Speed and plagiarism prevention are highly monitored."
  },
  {
    id: "icpc-2026",
    name: "ICPC 2026-27 (India Regionals)",
    organizer: "ICPC Foundation (Amritapuri / Chennai / Kanpur)",
    status: "upcoming",
    deadline: "2026-10-15T23:59:00+05:30",
    applyLink: "https://icpc.global/regionals/upcoming",
    eligibility: "College/university students (standard ICPC age and eligibility rules). Team of 3.",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["Competitive Programming / Advanced Algorithms"],
    format: "Hybrid",
    process: [
      { step: "Team Registration", detail: "Form a team of 3 from the same university and register on ICPC global portal (Fee ~₹1500)." },
      { step: "Preliminary Contest", detail: "Online programming contest held on a weekend." },
      { step: "Regional Onsite Contest", detail: "Selected teams compete onsite at Amritapuri, Chennai, or Kanpur." },
      { step: "Asia West Championship", detail: "Top regional teams compete in the continental round." },
      { step: "World Finals", detail: "Continental champions fly to the ICPC World Finals." }
    ],
    perks: {
      compensation: "Unlocks interview requests from top tier tech giants and quant firms",
      rewards: "Certificates, medals, and prestigious trophies",
      other: "Free coaching bootcamps, and top-tier global programmer status"
    },
    tags: ["Competitive Programming", "National Recognition"],
    prizePool: "Trophies & Global Recognition",
    notes: "Known as the 'Olympics of Programming'. Requires strong team-coordination and algorithmic depth."
  },
  {
    id: "hackwithinfy-2027",
    name: "HackWithInfy 2027",
    organizer: "Infosys",
    status: "upcoming",
    deadline: "2027-02-28T23:59:00+05:30",
    applyLink: "https://www.infosys.com/careers/hackwithinfy.html",
    eligibility: "B.E./B.Tech/M.E./M.Tech/MCA/MS students, graduating in 2027 or 2028. Minimum CGPA of ~7.0.",
    gradYears: [2027, 2028],
    tracks: ["Software Development", "Advanced DSA"],
    format: "Hybrid",
    process: [
      { step: "Placement/Survey Nomination", detail: "Nominated by college TPO or via Infosys Survey form. InfyTQ account mandatory." },
      { step: "Round 1: Virtual Code-Rush", detail: "Individual online programming test. Dynamic programming, graphs, and greedy algorithms." },
      { step: "Round 2: Semi-Finals", detail: "Deeper algorithmic challenge for top qualifiers." },
      { step: "Grand Finale", detail: "4-day hackathon onsite. Teams are formed by Infosys to solve complex projects." }
    ],
    perks: {
      compensation: "Direct PPI for Specialist Programmer (SP+ ~₹11-12 LPA) or Specialist Programmer (SP ~₹9 LPA)",
      rewards: "Cash prize pool of ₹5,50,000 for top teams",
      other: "Interaction with Infosys tech leadership and certificate of achievement"
    },
    tags: ["Software Development", "PPI/Internship", "Prizes"],
    prizePool: "₹5,50,000+",
    notes: "Infosys awards partial marks for test cases, so submit solutions even if incomplete."
  },
  {
    id: "hack-iitk-2027",
    name: "HACK IITK / C3iHub Cybersecurity Hackathon",
    organizer: "C3iHub, IIT Kanpur",
    status: "upcoming",
    deadline: "2026-12-12T23:59:00+05:30",
    applyLink: "https://hackathon.c3ihub.iitk.ac.in/",
    eligibility: "Engineering and Science students (strongly tailored for Cyber Security / Networks specializations).",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["Cybersecurity", "Critical Infrastructure Security", "Penetration Testing", "Cryptography"],
    format: "Hybrid",
    process: [
      { step: "Online Registration", detail: "Register on C3iHub hackathon page (expected Oct-Dec 2026)." },
      { step: "Qualification Rounds", detail: "Online CTF (Capture the Flag) and threat analysis challenge." },
      { step: "Grand Finale", detail: "In-person cybersecurity challenge and hackathon at IIT Kanpur campus." }
    ],
    perks: {
      compensation: "Potential research internships and project pathways at C3iHub, IIT Kanpur",
      rewards: "Cash awards, trophies, and certificates",
      other: "Mentorship from premier cyber security researchers, access to specialized resources"
    },
    tags: ["Cybersecurity", "National Recognition", "PPI/Internship"],
    prizePool: "IITK Mentorship & Cash Awards",
    notes: "Ideal for Cyber Security specializations. Test setups focus heavily on real infrastructure vulnerabilities."
  },
  {
    id: "smarthorizon-2026",
    name: "Smart Horizon 48-Hour International Hackathon",
    organizer: "New Horizon College of Engineering (NHCE, Bangalore)",
    status: "upcoming",
    deadline: "2026-08-25T23:59:00+05:30",
    applyLink: "https://newhorizonindia.edu/smarthorizon/",
    eligibility: "Students from engineering colleges in India (especially AI&ML, CSE, IT, Cyber security, ECE).",
    gradYears: [2026, 2027, 2028, 2029, 2030],
    tracks: ["AI for Social Good", "Sustainability & Smart Cities", "Health-Tech", "Digital Governance", "Cybersecurity"],
    format: "Onsite",
    process: [
      { step: "Registration & Idea Submission", detail: "Register and submit team synopsis by August 25, 2026." },
      { step: "Evaluation", detail: "Shortlisting based on utility, originality, and feasibility." },
      { step: "48-Hour Hackathon", detail: "3-day onsite build phase at NHCE Bangalore (September 3–5, 2026)." }
    ],
    perks: {
      compensation: "Industry mentor exposure (IBM, Oracle, Microland, Capgemini, Nvidia)",
      rewards: "TA reimbursement up to ₹10,000 per team for travel",
      other: "National and international recognition certificate, swag bag"
    },
    tags: ["AI/ML", "Software Development", "Cybersecurity", "National Recognition"],
    prizePool: "TA Reimbursement & Awards",
    notes: "Industry partnership event with direct feedback from corporate sponsors."
  },
  {
    id: "goldmansachs-gsih",
    name: "Goldman Sachs India Hackathon 2027",
    organizer: "Goldman Sachs",
    status: "upcoming",
    deadline: "2027-05-10T23:59:00+05:30",
    applyLink: "https://www.goldmansachs.com/careers/students/programs-and-internships/india/hackathon",
    eligibility: "Engineering students from selected premium institutions (IITs, NITs, BITS, IIITs, DTU, NSUT, etc.).",
    gradYears: [2027, 2028],
    tracks: ["Computer Science (DSA, algorithms)", "Quantitative (stats, probability, linear algebra)"],
    format: "Online",
    process: [
      { step: "HackerRank Registration", detail: "Register online via HackerRank GS portal (Expected April 2027)." },
      { step: "Online Hackathon", detail: "100% online 12-hour challenge window (9 AM - 9 PM IST) solving CS/Quant problems." },
      { step: "Interviews", detail: "Top scorers fast-tracked for technical and behavioral interviews." }
    ],
    perks: {
      compensation: "Pre-Placement Interview (PPI) for analyst/internship roles",
      rewards: "MacBook Air (1st place), iPhone (2nd place), iPad Pro (3rd place)",
      other: "Direct interaction and mentoring from Goldman Sachs engineers, campus finale"
    },
    tags: ["Software Development", "PPI/Internship", "High Perks"],
    prizePool: "MacBook Air, iPhone & iPad Pro",
    notes: "Quant track requires high mathematical accuracy. Checked heavily for uniqueness of solutions."
  },
  {
    id: "amazon-hackon-7",
    name: "Amazon HackOn Season 7",
    organizer: "Amazon India",
    status: "upcoming",
    deadline: "2027-05-28T23:59:00+05:30",
    applyLink: "https://unstop.com/",
    eligibility: "B.Tech/M.Tech/MCA students with min. 6.5 CGPA. CS, IT, AI/DS, Cyber, ECE, EE, and circuital branches.",
    gradYears: [2027, 2028],
    tracks: ["Generative AI", "Software Development", "Cloud Tech & Scalable Architecture"],
    format: "Hybrid",
    process: [
      { step: "Team Registration", detail: "Register on Unstop as a team of 2–3. Expected April-May 2027." },
      { step: "Online Coding Test", detail: "100-minute proctored coding challenge (each member must clear) + GenAI MCQs." },
      { step: "Kickoff & Problem Release", detail: "Official problem statement briefing webinar." },
      { step: "48-Hour Build Phase", detail: "Build and submit prototype/code within the timeline." },
      { step: "Mentorship & Finale", detail: "Receive guidance from AWS/Amazon engineers and pitch at the Grand Finale (Onsite)." }
    ],
    perks: {
      compensation: "PPI opportunities for Software Development Engineer (SDE) or Internship roles",
      rewards: "₹2,25,000 total prize pool (₹1L Winners, ₹75k Runners-up, ₹50k 2nd Runners-up)",
      other: "Official Amazon swag kits, mentorship, and cloud credit vouchers"
    },
    tags: ["Software Development", "AI/ML", "Prizes", "PPI/Internship"],
    prizePool: "₹2,25,000 + SDE Job Offers",
    notes: "Requires all team members to perform well in the initial coding assessment to qualify."
  },
  {
    id: "walmart-codehers",
    name: "Walmart CodeHers 2027",
    organizer: "Walmart Global Tech India",
    status: "upcoming",
    deadline: "2027-03-15T23:59:00+05:30",
    applyLink: "https://unstop.com/",
    eligibility: "Female engineering students only, circuit branches (CS/IT/ECE/EE/EEE/AIDS/AIML), minimum CGPA of ~7.0.",
    gradYears: [2027, 2028],
    tracks: ["Software Development / DSA & System Fundamentals"],
    format: "Online",
    process: [
      { step: "Registration", detail: "Register on Unstop. Expected around Feb-March 2027." },
      { step: "Round 1: MCQ Assessment", detail: "MCQs on DSA, OOP, OS, DBMS, Networks, and Aptitude." },
      { step: "Round 2: Coding Challenge", detail: "Proctored programming challenges testing core DSA." },
      { step: "Round 3: Interviews", detail: "Fast-tracked technical and management interviews." }
    ],
    perks: {
      compensation: "PPI for Full-Time SDE Role (~₹18–21 LPA) or Summer Internship (~₹1,00,000/month stipend)",
      rewards: "Cash prizes of ₹25,000 - ₹30,000 for top 15 candidates per batch",
      other: "Fully sponsored relocation support (airfare & accommodation) for selected interns/hires"
    },
    tags: ["Software Development", "PPI/Internship", "Prizes"],
    prizePool: "₹25K-30K Cash + ₹18-21 LPA Jobs",
    notes: "Exclusive coding and hiring opportunity for women engineers in tech."
  }
];
