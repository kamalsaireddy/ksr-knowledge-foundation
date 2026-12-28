/* ============================================================
   WEBSITE CONTENT — videos, events, opportunities, resources,
   book campaigns, impact numbers and FAQs.
   How to edit: see CONTENT-GUIDE.md. Keep commas between items.
   Dates use the format "YYYY-MM-DD" or "YYYY-MM-DDTHH:MM".
   Never put anyone's private phone number or address in this file:
   it is public.
   ============================================================ */
window.KSR_CONTENT = {

  /* ---------- Impact numbers ----------
     Use real, recorded numbers only. null shows "To be updated". */
  impact: [
    { label: "Videos published", value: 4 },
    { label: "Verified opportunities shared", value: 18 },
    { label: "Books collected", value: null },
    { label: "Books distributed", value: null },
    { label: "Students reached", value: null },
    { label: "Volunteers engaged", value: null },
    { label: "English practice sessions", value: null },
    { label: "Community events held", value: null }
  ],
  // Only numbers you fill in are shown; items left as null stay hidden until you have real figures.
  impactUpdated: "2026-12-23",

  /* ---------- Events ----------
     status: "open" (registration open), "closed", "full", "draft" (not confirmed yet)
     category must be one of: English-speaking circle, Book collection drive,
     Book distribution, Career guidance, Resume & mock interview, Student meetup,
     Volunteer orientation, Online awareness session */
  events: [
    {
      id: "english-circle-sample",
      sample: true,
      status: "draft",
      title: "English-speaking circle for beginners",
      category: "English-speaking circle",
      description: "A relaxed group conversation for people who understand English but feel shy speaking it. Short topics, small groups, no judgement.",
      start: "2026-11-21T10:30",
      end: "2026-11-21T12:00",
      timezone: "IST (UTC+5:30)",
      venue: "Venue to be confirmed",
      online: false,
      meetingLink: "",
      registrationDeadline: "2026-11-19",
      capacity: 20,
      accessibility: "Details will be shared when the venue is confirmed.",
      organiserEmail: ""
    },
    {
      id: "resume-workshop-sample",
      sample: true,
      status: "draft",
      title: "Resume basics: your first one-page resume",
      category: "Resume & mock interview",
      description: "Bring a draft or start from nothing. We go through what recruiters look for in a fresher resume and help each other improve one section at a time.",
      start: "2026-12-05T16:00",
      end: "2026-12-05T17:30",
      timezone: "IST (UTC+5:30)",
      venue: "Online",
      online: true,
      meetingLink: "",
      registrationDeadline: "2026-12-03",
      capacity: 40,
      accessibility: "Online session. Captions will be switched on where the platform allows.",
      organiserEmail: ""
    },
    {
      id: "book-drive-sample-past",
      sample: true,
      status: "closed",
      title: "Sample past event: book collection drive",
      category: "Book collection drive",
      description: "This sample shows how a finished event appears in the Past events list.",
      start: "2026-09-12T10:00",
      end: "2026-09-12T13:00",
      timezone: "IST (UTC+5:30)",
      venue: "Sample venue",
      online: false,
      meetingLink: "",
      registrationDeadline: "2026-09-10",
      capacity: null,
      accessibility: "",
      organiserEmail: ""
    }
  ],

  /* ---------- Videos ----------
     youtubeId is the code after "watch?v=" in a YouTube link.
     For https://www.youtube.com/watch?v=abc123XYZ the youtubeId is "abc123XYZ".
     Leave thumbnail empty to use YouTube's own thumbnail.
     published: a video shows on the site from this date (India time), so you can
     add scheduled YouTube videos early and each appears on its own day.
     pages: extra pages that show it in a "Watch" strip: "books", "english",
     "opportunities", "get-involved". Every video is always on the Learning hub. */
  videos: [
    {
      id: "what-ksr-does",
      featured: true,
      short: false,
      title: "What KSR Knowledge Foundation does",
      description: "Talent is everywhere. Access isn’t. In 35 seconds: verified jobs, internships and scholarships with official links, donated books passed on, and English practice where mistakes are welcome.",
      category: "Community Stories",
      published: "2026-12-23",
      youtubeId: "8IYzdpmSWWw",
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "why-we-started",
      featured: false,
      short: true,
      title: "Why we started: the gap isn’t talent, it’s access",
      description: "Working in IT, we see capable students and job seekers miss opportunities every day. Here’s what KSR Knowledge Foundation is doing about it.",
      category: "Community Stories",
      published: "2026-10-24",
      youtubeId: "BY3o9aqAgwY",
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "tell-me-about-yourself",
      featured: false,
      short: true,
      title: "How to answer “Tell me about yourself” as a fresher",
      description: "A simple three-step answer: Present, Past, Future. Keep it under a minute and practise it out loud.",
      category: "Interview Preparation",
      published: "2026-10-24",
      youtubeId: "R8zP_46tXIg",
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "fake-job-offer",
      featured: false,
      short: true,
      title: "5 signs of a fake job offer",
      description: "Never pay to get hired. Five red flags to watch for, and what to do before you reply.",
      category: "Awareness & Public Resources",
      published: "2026-10-24",
      youtubeId: "wtXY_z928Rk",
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "donate-old-books-telugu",
      featured: false,
      short: true,
      title: "Donate your old books (Telugu)",
      description: "Books you've finished can help a student prepare for an exam or interview. How to donate your old books through KSR, explained in Telugu.",
      category: "Community Stories",
      published: "2027-01-03",
      youtubeId: "ju2mr0ygBwE",
      pages: ["books"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "why-should-we-hire-you",
      featured: false,
      short: true,
      title: "“Why should we hire you?”: how to answer",
      description: "A simple way to answer one of the most common interview questions with confidence, even as a fresher.",
      category: "Interview Preparation",
      published: "2027-01-04",
      youtubeId: "aSoiYToZR9w",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "english-mistakes-telugu",
      featured: false,
      short: true,
      title: "3 common English mistakes (Telugu)",
      description: "Three mistakes many of us make when speaking English, and how to fix them. Explained in Telugu.",
      category: "English Learning",
      published: "2027-01-05",
      youtubeId: "NKu5Um0TqDA",
      pages: ["english"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "resume-mistakes",
      featured: false,
      short: true,
      title: "3 resume mistakes freshers make",
      description: "Three small resume mistakes that cost freshers interview calls, and what to do instead.",
      category: "Interview Preparation",
      published: "2027-01-06",
      youtubeId: "tQ6iHan5ZaQ",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "upi-refund-failed",
      featured: false,
      short: true,
      title: "UPI payment failed but money deducted? What to do",
      description: "What to do when a UPI payment fails but money leaves your account, and where to raise a complaint.",
      category: "Awareness & Public Resources",
      published: "2027-01-07",
      youtubeId: "9I7BREWUuRM",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "salary-question",
      featured: false,
      short: true,
      title: "How to answer the salary question",
      description: "How to handle “What are your salary expectations?” in an interview without underselling yourself.",
      category: "Interview Preparation",
      published: "2027-01-08",
      youtubeId: "5NANXTc2row",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "english-10-minutes-telugu",
      featured: false,
      short: true,
      title: "Practise English 10 minutes a day (Telugu)",
      description: "A small daily habit to build your English speaking: just 10 minutes a day. Explained in Telugu.",
      category: "English Learning",
      published: "2027-01-09",
      youtubeId: "YtQzr12mBYE",
      pages: ["english"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "questions-for-hr",
      featured: false,
      short: true,
      title: "3 questions to ask HR at the end",
      description: "When the interviewer asks “Do you have any questions?”, here are three good ones to ask.",
      category: "Interview Preparation",
      published: "2027-01-10",
      youtubeId: "Oa1VJx1cx9w",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "bhogi-old-books-telugu",
      featured: false,
      short: true,
      title: "This Bhogi, give old books a new life (Telugu)",
      description: "On Bhogi we let go of old things. This year, pass your old books on to someone who needs them. In Telugu.",
      category: "Community Stories",
      published: "2027-01-11",
      youtubeId: "qRo-cwgDGeo",
      pages: ["books"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "youth-day-one-hour",
      featured: false,
      short: true,
      title: "National Youth Day: give 1 hour a week",
      description: "On National Youth Day, a simple ask: give one hour a week to help someone learn, prepare or speak up.",
      category: "Community Stories",
      published: "2027-01-12",
      youtubeId: "Ixi27mEOqEw",
      pages: ["get-involved"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "swayam-free-courses-telugu",
      featured: false,
      short: true,
      title: "Free SWAYAM courses you can join (Telugu)",
      description: "SWAYAM offers free online courses from Indian universities. What it is and how to join, explained in Telugu.",
      category: "Scholarships & Education",
      published: "2027-01-13",
      youtubeId: "18s5zPlKJ4A",
      pages: ["opportunities"],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    },
    {
      id: "message-after-interview",
      featured: false,
      short: true,
      title: "What to message after an interview",
      description: "A short, polite follow-up message to send after your interview, and when to send it.",
      category: "Interview Preparation",
      published: "2027-01-14",
      youtubeId: "1pjJO6JU1PQ",
      pages: [],
      thumbnail: "",
      sources: [],
      captions: "",
      reviewed: ""
    }
  ],

  /* ---------- Opportunities ----------
     levels: who can apply. Use any of: "School students", "10th pass", "12th / ITI", "Diploma", "Graduate", "Postgraduate"
     region: "All India", or a state such as "Telangana" (used by the Location filter)
     Only add opportunities you have checked on the official source.
     verified: the date YOU checked it. deadline: "" if none. */
  opportunities: [
    {
      id: "nsp-central-schemes-2026-27",
      levels: ["12th / ITI", "Diploma", "Graduate", "Postgraduate"],
      region: "All India",
      type: "Scholarship",
      title: "NSP central scholarships 2026-27: PM-USP, AICTE Pragati, Saksham & Swanath",
      organisation: "Government of India (National Scholarship Portal)",
      description: "Central scholarships for college and technical students, including the PM-USP Central Sector Scheme and AICTE’s Pragati (girls), Saksham (students with disabilities) and Swanath schemes.",
      eligibility: "Depends on the scheme; check your scheme’s rules on NSP. One Time Registration needed",
      location: "All India (online)",
      deadline: "2026-12-31",
      deadlineNote: "student last date",
      sourceUrl: "https://scholarships.gov.in/",
      applyUrl: "https://scholarships.gov.in/",
      verified: "2026-12-23"
    },
    {
      id: "bom-generalist-officer-2026",
      levels: ["Graduate", "Postgraduate"],
      region: "All India",
      type: "Job",
      title: "Bank of Maharashtra Generalist Officer (Scale II): 500 posts",
      organisation: "Bank of Maharashtra",
      description: "Permanent officer posts in Scale II under Project 2026-27. Selection by written test and/or interview.",
      eligibility: "Graduates (CA/CMA/CS also eligible) with the experience set out in the notification",
      location: "All India",
      deadline: "2026-12-31",
      deadlineNote: "",
      sourceUrl: "https://bankofmaharashtra.bank.in/",
      applyUrl: "https://bankofmaharashtra.bank.in/",
      verified: "2026-12-23"
    },
    {
      id: "nhpc-apprentice-2026",
      levels: ["12th / ITI", "Diploma", "Graduate"],
      region: "All India",
      type: "Internship",
      title: "NHPC Apprentice: 136 seats (Graduate, Diploma, ITI)",
      organisation: "NHPC Limited",
      description: "One-year apprenticeship for freshers at NHPC’s corporate office in Faridabad, Haryana.",
      eligibility: "Graduate, diploma or ITI holders; age 18–30. Register on NATS/NAPS as required",
      location: "Faridabad, Haryana",
      deadline: "2027-01-05",
      deadlineNote: "till 5 pm",
      sourceUrl: "https://www.nhpcindia.com/",
      applyUrl: "https://www.nhpcindia.com/",
      verified: "2026-12-23"
    },
    {
      id: "nlc-apprentice-2026",
      levels: ["Diploma", "Graduate"],
      region: "All India",
      type: "Internship",
      title: "NLC India Apprentice: 544 seats",
      organisation: "NLC India Limited, Neyveli",
      description: "394 Graduate Apprentice and 150 Technician (Diploma) Apprentice seats with a monthly stipend.",
      eligibility: "Engineering/non-engineering graduates and diploma holders as per notification L&DC/05/2026",
      location: "Neyveli, Tamil Nadu",
      deadline: "2027-01-06",
      deadlineNote: "",
      sourceUrl: "https://www.nlcindia.in/",
      applyUrl: "https://www.nlcindia.in/",
      verified: "2026-12-23"
    },
    {
      id: "grid-india-apprentice-2026",
      levels: ["Graduate"],
      region: "All India",
      type: "Internship",
      title: "GRID-INDIA Graduate Apprentice: 52 seats",
      organisation: "Grid Controller of India Limited",
      description: "Graduate apprenticeship in Electrical, CS/IT, HR, Civil and Finance. Must be able to join by 31 March 2027.",
      eligibility: "B.Tech, BA, BBA, B.Com and other listed degrees. Register on the NATS portal first",
      location: "Across India",
      deadline: "2027-01-14",
      deadlineNote: "till 11:45 pm",
      sourceUrl: "https://grid-india.in/",
      applyUrl: "https://grid-india.in/",
      verified: "2026-12-23"
    },
    {
      id: "tgpsc-technical-posts-2026",
      levels: ["12th / ITI", "Diploma"],
      region: "Telangana",
      type: "Job",
      title: "TGPSC Technical Posts: 235 vacancies",
      organisation: "Telangana Public Service Commission",
      description: "Technical Assistant, Surveyor, Tracer, Assistant Driller and other posts at State, Zonal and District level (Notification 08/G/MS/2026).",
      eligibility: "ITI trade certificate or Diploma as per post; age 18–44 (relaxation as per rules). OTR needed",
      location: "Telangana",
      deadline: "2027-01-20",
      deadlineNote: "till 5 pm",
      sourceUrl: "https://www.tgpsc.gov.in/",
      applyUrl: "https://www.tgpsc.gov.in/",
      verified: "2026-12-23"
    },
    {
      id: "isi-apprentice-2026",
      levels: ["Diploma", "Graduate"],
      region: "All India",
      type: "Internship",
      title: "Indian Statistical Institute Apprentice: 52 seats",
      organisation: "Indian Statistical Institute (ISI)",
      description: "12-month apprenticeship in admin, accounts, IT, library, civil and electrical. Stipend ₹12,300/month for graduates and ₹10,900 for diploma holders.",
      eligibility: "Graduates or diploma holders who passed in 2024, 2025 or 2026; age 18–25. Google Form plus a hard copy to the centre",
      location: "Kolkata, Delhi, Bengaluru, Chennai, Tezpur",
      deadline: "2027-01-21",
      deadlineNote: "online form",
      sourceUrl: "https://www.isical.ac.in/",
      applyUrl: "https://www.isical.ac.in/",
      verified: "2026-12-23"
    },
    {
      id: "pm-internship-round-3",
      levels: ["10th pass", "12th / ITI", "Diploma", "Graduate"],
      region: "All India",
      type: "Internship",
      title: "PM Internship Scheme (Round 3)",
      organisation: "Ministry of Corporate Affairs, Government of India",
      description: "Paid internships of 6 or 9 months with participating companies, with ₹9,000 monthly support. Companies post listings on a rolling basis, each with its own closing date.",
      eligibility: "Age 18–25, not in full-time job; family income limits apply; eligible final-year UG/PG students can also apply",
      location: "Across India",
      deadline: "2026-12-31",
      deadlineNote: "rolling; each listing has its own last date",
      sourceUrl: "https://pminternship.mca.gov.in/",
      applyUrl: "https://pminternship.mca.gov.in/",
      verified: "2026-10-28"
    },
    {
      id: "pmss-ksb-2026-27",
      levels: ["12th / ITI"],
      region: "All India",
      type: "Scholarship",
      title: "Prime Minister’s Scholarship Scheme (PMSS) 2026-27",
      organisation: "Kendriya Sainik Board, Ministry of Defence",
      description: "Monthly scholarship for first-year students in approved professional and technical courses.",
      eligibility: "Wards and widows of ex-servicemen / ex-Coast Guard personnel; first-year students; see KSB rules",
      location: "All India (online)",
      deadline: "2026-12-31",
      deadlineNote: "fresh applications",
      sourceUrl: "https://ksb.gov.in/",
      applyUrl: "https://online.ksb.gov.in/",
      verified: "2026-10-28"
    }
  ],

  /* ---------- Free public resources ----------
     Official portals. Fill in `reviewed` after you open each link and confirm it works. */
  resources: [
    { title: "National Scholarship Portal", topic: "Scholarships", description: "Government of India portal for central and state scholarship applications.", url: "https://scholarships.gov.in/", reviewed: "" },
    { title: "SWAYAM", topic: "Free courses", description: "Free online courses from Indian universities and institutions, some with certificates.", url: "https://swayam.gov.in/", reviewed: "" },
    { title: "National Career Service", topic: "Jobs & careers", description: "Government job portal with listings, career counselling information and job fairs.", url: "https://www.ncs.gov.in/", reviewed: "" },
    { title: "AICTE Internship Portal", topic: "Internships", description: "Internship listings for students of AICTE-approved institutions.", url: "https://internship.aicte-india.org/", reviewed: "" },
    { title: "British Council LearnEnglish", topic: "English learning", description: "Free grammar, vocabulary, listening and reading practice at different levels.", url: "https://learnenglish.britishcouncil.org/", reviewed: "" }
  ],

  /* ---------- Book collection campaigns ---------- */
  campaigns: [
    {
      sample: true,
      title: "Sample campaign: English learning books",
      description: "Grammar books, dictionaries and spoken-English guides for students preparing for interviews.",
      status: "Planned",
      period: "Dates to be announced"
    }
  ],

  /* ---------- Frequently asked questions ---------- */
  faqs: [
    { q: "Is this a registered organisation?", a: "Not yet, and we want to be upfront about that. We are first building a community of learners, volunteers and supporters. Once we have a steady group and a record of activities, we plan to apply for formal registration and will publish the details on our About page." },
    { q: "How can I support you right now?", a: "Follow us, share our posts with someone who could use them, join the community, or donate a book. At this stage, followers and word of mouth help us more than anything else." },
    { q: "Do you accept money donations?", a: "No. We currently accept books and volunteer time only. If anyone asks you for money in our name, please do not pay and let us know." },
    { q: "Do I have to pay to join or attend events?", a: "No. Joining the community and attending our sessions is free." },
    { q: "Do you guarantee jobs or English fluency?", a: "No. We share verified information and create practice opportunities. Progress depends on many things, and we are honest about that." },
    { q: "Which books do you accept?", a: "English grammar books, dictionaries, vocabulary and spoken-English guides, interview-preparation material, educational textbooks and general reading books in usable condition." },
    { q: "What do you do with my personal details?", a: "We use them only to respond to you and coordinate the activity you asked about. We never publish donor or recipient details. See the privacy policy for more." }
  ]
};

/* Category lists used by the filters. Add a new category here before using it above. */
window.KSR_EVENT_CATEGORIES = ["English-speaking circle", "Book collection drive", "Book distribution", "Career guidance", "Resume & mock interview", "Student meetup", "Volunteer orientation", "Online awareness session"];
window.KSR_VIDEO_CATEGORIES = ["Career Opportunities", "Job & Internship Updates", "English Learning", "Interview Preparation", "Scholarships & Education", "Digital Skills", "Community Stories", "Awareness & Public Resources"];

/* ---------- "Coming soon" messages ----------
   Shown wherever a section has no real content yet (and when someone taps a
   learning-hub topic). Edit the quotes freely. Leave `by` empty ("") for our own lines. */
window.KSR_COMING_SOON = {
  title: "Coming soon",
  message: "Stay tuned: together, we’ll change the world.",
  quotes: {
    "default": { text: "The journey of a thousand miles begins with a single step.", by: "Lao Tzu" },
    "events": { text: "The journey of a thousand miles begins with a single step.", by: "Lao Tzu" },
    "opportunities": { text: "Arise, awake, and stop not till the goal is reached.", by: "Swami Vivekananda" },
    "books": { text: "A book you’ve finished can be someone else’s beginning.", by: "" },
    "impact": { text: "Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.", by: "A. P. J. Abdul Kalam" },
    "videos": { text: "Education is the most powerful weapon which you can use to change the world.", by: "Nelson Mandela" },
    "Career Opportunities": { text: "Arise, awake, and stop not till the goal is reached.", by: "Swami Vivekananda" },
    "Job & Internship Updates": { text: "The journey of a thousand miles begins with a single step.", by: "Lao Tzu" },
    "English Learning": { text: "Every confident speaker was once a nervous beginner who kept practising.", by: "" },
    "Interview Preparation": { text: "Excellence is a continuous process and not an accident.", by: "A. P. J. Abdul Kalam" },
    "Scholarships & Education": { text: "Education is the most powerful weapon which you can use to change the world.", by: "Nelson Mandela" },
    "Digital Skills": { text: "The skills you learn today open the doors you walk through tomorrow.", by: "" },
    "Community Stories": { text: "Small steps, taken together, travel far.", by: "" },
    "Awareness & Public Resources": { text: "Knowledge is power.", by: "Francis Bacon" }
  },
  // Short descriptions for the learning-hub topic tiles
  topics: {
    "Career Opportunities": "Where to look, what to apply for, and how to stand out.",
    "Job & Internship Updates": "Verified openings explained in a few minutes.",
    "English Learning": "Everyday and workplace English, one small lesson at a time.",
    "Interview Preparation": "Common questions, how to answer them, and practice tips.",
    "Scholarships & Education": "How to find and apply for scholarships and courses.",
    "Digital Skills": "Practical computer and online skills for study and work.",
    "Community Stories": "Real journeys from people in our community.",
    "Awareness & Public Resources": "Government schemes and public services, explained simply."
  }
};

/* ---------- Moments (real photos) ----------
   Add photos from your activities here. They appear on the home page automatically.
   Only use photos you have permission to share. Put the image file next to index.html.
   Example: { image: "circle-1.jpg", alt: "Students practising English in a circle", caption: "English Speaking Circle #1, Hyderabad" } */
window.KSR_MOMENTS = [
  {
    image: "moment-interview-session-1.jpg",
    title: "Interview skills session for freshers",
    caption: "We sat down with fresher students to talk through how to prepare for an interview: researching the role, introducing yourself, and answering with confidence.",
    alt: "Kamal, seen from behind, speaks to a room of fresher students seated in a circle, listening closely."
  },
  {
    image: "moment-interview-session-2.jpg",
    title: "Questions freshers are afraid to ask",
    caption: "The best part was the open conversation: what interviewers look for, how to handle nerves, and what to do when you don't know an answer.",
    alt: "Kamal stands in the middle of the room answering questions, with students seated along both sides."
  }
];

/* ---------- Written guides ---------- */
window.KSR_GUIDES = [
  { title: "How to spot a fake job offer", description: "Five warning signs, what to check, and what to do if you’ve been asked to pay.", url: "guide-fake-job-offers.html", topic: "Awareness & Public Resources", minutes: 4 }
];
