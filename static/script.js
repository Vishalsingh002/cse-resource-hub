// =====================================================================
// Quantum University Academic Archive — Modern Minimalist Frontend Engine
// (Modeled faithfully after the reference student portal design)
// =====================================================================

const DEFAULT_TYPES = {
  pyq: "Previous Year Question (PYQ)",
  mid: "Mid-Term Exam",
  mft: "MFT (Mid Final Term)",
  ent: "End-Term Exam",
  notes: "Notes & Lecture Slides",
  syl: "Syllabus Guide",
  tut: "Tutorials & Assignments",
  lab: "Lab Manuals",
};

const TYPE_SHORT = {
  pyq: "PYQ",
  mid: "MID TERM",
  mft: "MFT",
  ent: "END TERM",
  notes: "NOTES",
  syl: "SYLLABUS",
  tut: "TUTORIAL",
  lab: "LAB MANUAL",
};

const TYPE_ICONS = {
  pyq: "📝",
  mid: "🎯",
  mft: "📋",
  ent: "🏆",
  notes: "📚",
  syl: "📑",
  tut: "💡",
  lab: "🔬",
};

const TYPE_COLORS = {
  pyq: { css: "--pyq-color", tintCss: "--pyq-tint" },
  mid: { css: "--mid-color", tintCss: "--mid-tint" },
  mft: { css: "--mft-color", tintCss: "--mft-tint" },
  ent: { css: "--end-color", tintCss: "--end-tint" },
  notes: { css: "--notes-color", tintCss: "--notes-tint" },
  syl: { css: "--syl-color", tintCss: "--syl-tint" },
  tut: { css: "--tut-color", tintCss: "--tut-tint" },
  lab: { css: "--lab-color", tintCss: "--lab-tint" },
};

const BRANCH_ICONS = {
  all: "🌐",
  cse: "💻",
  aiml: "🤖",
  ds: "📊",
  cs: "🛡️",
  ece: "📡",
  me: "⚙️",
  ce: "🏗️",
  bca: "📱",
  mca: "🚀",
  bba: "💼",
  bpharma: "💊",
};

// =====================================================================
// Quantum University Academic Departments & Programs Architecture
// (Faithfully modeled after Quantum University Official Program Structure)
// =====================================================================
const DEPARTMENTS = [
  {
    id: "engineering",
    name: "ENGINEERING",
    icon: "💻",
    branches: [
      { id: "cse", code: "B.TECH CSE", name: "Computer Science & Engineering", semesters: 8, aliases: ["cse", "cs", "computer science"] },
      { id: "cys", code: "B.TECH CYS", name: "Cyber Security and Digital Forensics", semesters: 8, aliases: ["cys", "cyber", "cse", "cs"] },
      { id: "aiml", code: "B.TECH AI & ML", name: "AI & ML in Collaboration with Samatrix", semesters: 8, aliases: ["aiml", "ai & ml", "ai", "ml", "cse", "cs"] },
      { id: "cloud", code: "B.TECH CLOUD", name: "Cloud Computing and Virtualization", semesters: 8, aliases: ["cloud", "cse", "cs"] },
      { id: "fullstack", code: "B.TECH FULL STACK", name: "Full Stack Development with inurture", semesters: 8, aliases: ["full stack", "fullstack", "cse", "cs"] },
      { id: "ds", code: "B.TECH DATA SCIENCE", name: "AI & Data Science", semesters: 8, aliases: ["ds", "data science", "cse", "cs"] },
      { id: "robotics", code: "B.TECH AI & ROBOTICS", name: "AI & Robotics", semesters: 8, aliases: ["robotics", "ai & robotics", "cse", "cs"] },
      { id: "me", code: "B.TECH ME", name: "Mechanical Engineering with L&T", semesters: 8, aliases: ["me", "mechanical"] },
      { id: "ce", code: "B.TECH CIVIL", name: "Civil Engineering with L&T", semesters: 8, aliases: ["ce", "civil"] },
      { id: "ece", code: "B.TECH ECE", name: "ECE (Semiconductors) with L&T", semesters: 8, aliases: ["ece", "electronics"] },
      { id: "ee", code: "B.TECH EE", name: "Electrical Engineering", semesters: 8, aliases: ["ee", "electrical"] },
    ]
  },
  {
    id: "computer_app",
    name: "COMPUTER APPLICATION",
    icon: "📱",
    branches: [
      { id: "bca", code: "BCA", name: "Bachelor of Computer Applications", semesters: 6, aliases: ["bca"] },
      { id: "bca_mobile", code: "BCA (HONS) MOBILE APP", name: "BCA (Hons.) Mobile App Development", semesters: 6, aliases: ["bca", "mobile app"] },
      { id: "bca_iot", code: "BCA - IOT", name: "BCA - Internet of Things (IoT)", semesters: 6, aliases: ["bca", "iot"] },
      { id: "bca_aiml", code: "BCA - AI/ML", name: "BCA - AI/ML", semesters: 6, aliases: ["bca", "ai/ml", "aiml"] },
      { id: "mca", code: "MCA", name: "Master of Computer Applications", semesters: 4, aliases: ["mca"] },
    ]
  },
  {
    id: "diploma",
    name: "DIPLOMA",
    icon: "🏗️",
    branches: [
      { id: "dip_cse", code: "DIPLOMA CSE", name: "Computer Science & Engineering", semesters: 6, aliases: ["diploma cse", "dip cse"] },
      { id: "dip_me", code: "DIPLOMA ME", name: "Mechanical Engineering", semesters: 6, aliases: ["diploma me", "dip me"] },
      { id: "dip_ce", code: "DIPLOMA CIVIL", name: "Civil Engineering", semesters: 6, aliases: ["diploma civil", "dip civil"] },
      { id: "dip_ee", code: "DIPLOMA EE", name: "Electrical Engineering", semesters: 6, aliases: ["diploma ee", "dip ee"] },
    ]
  },
  {
    id: "management",
    name: "MANAGEMENT",
    icon: "💼",
    branches: [
      { id: "bba", code: "BBA", name: "Bachelor of Business Administration", semesters: 6, aliases: ["bba"] },
      { id: "bba_bi", code: "BBA (HONS) BUSINESS ANALYTICS", name: "BBA (Hons.) - Business Intelligence & Analytics", semesters: 6, aliases: ["bba", "business analytics"] },
      { id: "bba_digital", code: "BBA DIGITAL MARKETING", name: "BBA - Digital Marketing", semesters: 6, aliases: ["bba", "digital marketing"] },
      { id: "bba_trade", code: "BBA IMPORT & EXPORT", name: "BBA - Import & Export Management", semesters: 6, aliases: ["bba", "import export"] },
      { id: "bba_retail", code: "BBA RETAIL & TOURISM", name: "BBA - Retail & Tourism", semesters: 6, aliases: ["bba", "retail", "tourism"] },
      { id: "bba_hospital", code: "BBA HOSPITAL MANAGEMENT", name: "BBA - Hospital Management", semesters: 6, aliases: ["bba", "hospital management"] },
      { id: "mba", code: "MBA", name: "Master of Business Administration", semesters: 4, aliases: ["mba"] },
    ]
  },
  {
    id: "commerce",
    name: "COMMERCE & FINANCE",
    icon: "📊",
    branches: [
      { id: "bcom", code: "B.COM (HONS)", name: "Bachelor of Commerce (Hons.)", semesters: 6, aliases: ["b.com", "bcom"] },
      { id: "bcom_acca", code: "B.COM (HONS) ACCA", name: "B.Com (Hons.) Accounting & Taxation - ACCA UK", semesters: 6, aliases: ["acca", "bcom acca", "b.com"] },
    ]
  },
  {
    id: "sciences",
    name: "SCIENCES",
    icon: "🔬",
    branches: [
      { id: "bsc_physics", code: "B.SC (HONS) PHYSICS", name: "B.Sc (Hons.) Physics", semesters: 6, aliases: ["physics", "bsc physics"] },
      { id: "bsc_maths", code: "B.SC (HONS) MATHEMATICS", name: "B.Sc (Hons.) Mathematics", semesters: 6, aliases: ["mathematics", "maths", "bsc maths"] },
      { id: "bsc_chem", code: "B.SC (HONS) CHEMISTRY", name: "B.Sc (Hons.) Chemistry", semesters: 6, aliases: ["chemistry", "bsc chem"] },
      { id: "bsc_cbz", code: "B.SC (HONS) CBZ", name: "B.Sc (Hons.) CBZ", semesters: 6, aliases: ["cbz", "bsc cbz"] },
      { id: "bsc_biotech", code: "B.SC (HONS) BIOTECHNOLOGY", name: "B.Sc (Hons.) Biotechnology", semesters: 6, aliases: ["biotech", "biotechnology", "bsc biotech"] },
    ]
  },
  {
    id: "humanities",
    name: "HUMANITIES & SOCIAL SCIENCES",
    icon: "📚",
    branches: [
      { id: "ba_english", code: "B.A. (HONS) ENGLISH", name: "B.A. (Hons.) English", semesters: 6, aliases: ["ba english", "english"] },
      { id: "ba_econ", code: "B.A. (HONS) ECONOMICS", name: "B.A. (Hons.) Economics", semesters: 6, aliases: ["ba economics", "economics"] },
      { id: "ba_psych", code: "B.A. (HONS) PSYCHOLOGY", name: "B.A. (Hons.) Psychology", semesters: 6, aliases: ["ba psychology", "psychology"] },
    ]
  },
  {
    id: "agriculture",
    name: "AGRICULTURAL STUDIES",
    icon: "🌾",
    branches: [
      { id: "bsc_agri", code: "B.SC (HONS) AGRICULTURE", name: "B.Sc (Hons.) Agriculture", semesters: 8, aliases: ["agriculture", "agri", "bsc agriculture"] },
    ]
  },
  {
    id: "media",
    name: "MEDIA STUDIES & DESIGN",
    icon: "🎬",
    branches: [
      { id: "ba_journalism", code: "B.A. (HONS) JOURNALISM", name: "B.A. (Hons.) Journalism & Mass Comm", semesters: 6, aliases: ["journalism", "mass comm"] },
      { id: "bsc_animation", code: "B.SC ANIMATION & VFX", name: "B.Sc - Animation & VFX", semesters: 6, aliases: ["animation", "vfx"] },
    ]
  },
  {
    id: "health",
    name: "HEALTH SCIENCES",
    icon: "💊",
    branches: [
      { id: "dpharma", code: "D.PHARMA", name: "Diploma in Pharmacy", semesters: 4, aliases: ["d.pharma", "dpharma"] },
      { id: "bpharma", code: "B.PHARMA", name: "Bachelor of Pharmacy", semesters: 8, aliases: ["b.pharma", "bpharma"] },
      { id: "bmlt", code: "BMLT", name: "Bachelor in Medical Laboratory Technology", semesters: 6, aliases: ["bmlt"] },
      { id: "bmrit", code: "BMRIT", name: "B.Sc Medical Radiology & Imaging Technology", semesters: 6, aliases: ["bmrit"] },
      { id: "bpt", code: "BPT", name: "Bachelor of Physiotherapy", semesters: 8, aliases: ["bpt", "physiotherapy"] },
      { id: "bsc_optometry", code: "B.SC OPTOMETRY", name: "B.Sc (Optometry)", semesters: 6, aliases: ["optometry"] },
      { id: "bsc_nutrition", code: "B.SC NUTRITION", name: "B.Sc (Nutrition and Dietetics)", semesters: 6, aliases: ["nutrition", "dietetics"] },
    ]
  },
  {
    id: "hospitality",
    name: "HOSPITALITY & TOURISM",
    icon: "🏨",
    branches: [
      { id: "bhm", code: "BHM", name: "BHM - Bachelors in Hotel Management", semesters: 8, aliases: ["bhm", "hotel management"] },
      { id: "dip_hm", code: "DIPLOMA HM", name: "Diploma in Hotel Management", semesters: 4, aliases: ["diploma hotel management"] },
      { id: "cert_hm", code: "CERTIFICATE HM", name: "Certificate in Hotel Management", semesters: 2, aliases: ["certificate hotel management"] },
    ]
  },
  {
    id: "law",
    name: "LAW",
    icon: "⚖️",
    branches: [
      { id: "ba_llb", code: "BA LLB (HONS)", name: "BA LLB (Hons)", semesters: 10, aliases: ["ba llb", "ballb"] },
      { id: "bba_llb", code: "BBA LLB (HONS)", name: "BBA LLB (Hons)", semesters: 10, aliases: ["bba llb", "bballb"] },
    ]
  },
];

// Flattened list of all individual programs
const DEFAULT_BRANCHES = [
  { id: "all", code: "ALL", name: "All Branches" },
  ...DEPARTMENTS.flatMap((d) => d.branches.map((b) => ({ ...b, department: d.name })))
];

// Standard University Subject Registry per Branch & Semester
const CURRICULUM_REGISTRY = {
  cse_core: {
    1: ["Engineering Physics", "Engineering Mathematics - I", "Basic Electrical Engineering", "Programming for Problem Solving", "Technical Communication"],
    2: ["Engineering Chemistry", "Engineering Mathematics - II", "Basic Electronics Engineering", "Engineering Mechanics", "Environmental Studies"],
    3: ["Database Management System", "Discrete Design Structure", "Data Structure & Programming", "Digital Electronics", "Technical Skills Development-II", "Employability Skills II (Reasoning Ability)"],
    4: ["Computer Network", "Operating Systems", "Theory of Automata & Formal Language", "Object Oriented Programming Language and System with Java", "Employability Skills I(Aptitude Abilities)", "Technical Skills Development-III", "Computer Network Lab"],
    5: ["Design and Analysis of Algorithm", "Foundation of Cloud Computing", "Operating System", "R Programming", "Software Engineering"],
    6: ["Machine Learning", "Web Technologies & Full Stack", "Computer Graphics", "Information & Cyber Security"],
    7: ["Artificial Intelligence", "Deep Learning", "Compiler Design", "Cloud Architecture"],
    8: ["Major Project", "Industrial Internship", "Seminar"]
  },
  me: {
    1: ["Engineering Physics", "Engineering Mathematics - I", "Basic Electrical Engineering", "Engineering Graphics", "Technical English"],
    2: ["Engineering Chemistry", "Engineering Mathematics - II", "Basic Electronics Engineering", "Engineering Mechanics", "Workshop Practice"],
    3: ["Mechanics of Solids", "Material Science & Engineering", "Thermodynamics", "Fluid Mechanics", "Applied Mathematics - III"],
    4: ["Applied Thermodynamics", "Manufacturing Processes", "Kinematics of Machines", "Instrumentation & Control"],
    5: ["Heat and Mass Transfer", "Dynamics of Machines", "Design of Machine Elements", "Machine Drawing"],
    6: ["Refrigeration and Air Conditioning", "IC Engines", "Fluid Machines", "CAD/CAM"],
    7: ["Automobile Engineering", "Power Plant Engineering", "Mechatronics", "Operations Research"],
    8: ["Major Project", "Industrial Training", "Viva-Voce"]
  },
  ce: {
    1: ["Engineering Physics", "Engineering Mathematics - I", "Basic Electrical Engineering", "Engineering Graphics", "Technical English"],
    2: ["Engineering Chemistry", "Engineering Mathematics - II", "Basic Electronics Engineering", "Engineering Mechanics", "Environmental Studies"],
    3: ["Surveying", "Building Materials and Construction", "Mechanics of Solids", "Fluid Mechanics", "Engineering Geology"],
    4: ["Structural Analysis - I", "Geotechnical Engineering - I", "Transportation Engineering - I", "Hydraulics & Hydraulic Machines"],
    5: ["Design of Concrete Structures - I", "Environmental Engineering - I", "Structural Analysis - II", "Geotechnical Engineering - II"],
    6: ["Design of Steel Structures", "Transportation Engineering - II", "Water Resources Engineering", "Construction Planning & Management"],
    7: ["Design of Concrete Structures - II", "Estimation & Costing", "Bridge Engineering", "Earthquake Engineering"],
    8: ["Major Project", "Professional Practice", "Internship"]
  },
  ece: {
    1: ["Engineering Physics", "Engineering Mathematics - I", "Basic Electrical Engineering", "Programming for Problem Solving", "Technical English"],
    2: ["Engineering Chemistry", "Engineering Mathematics - II", "Basic Electronics Engineering", "Engineering Mechanics", "Environmental Studies"],
    3: ["Electronic Devices & Circuits", "Digital System Design", "Network Theory", "Signals and Systems", "Mathematics - III"],
    4: ["Analog Circuits", "Microprocessors and Microcontrollers", "Electromagnetic Fields", "Communication Systems"],
    5: ["Digital Signal Processing", "VLSI Design", "Control Systems", "Antenna and Wave Propagation"],
    6: ["Microwave Engineering", "Wireless Communication", "Embedded Systems", "Optical Communication"],
    7: ["Radar & Satellite Communication", "IoT Systems", "Digital Image Processing", "Machine Learning"],
    8: ["Major Project", "Internship", "Seminar"]
  },
  ee: {
    1: ["Engineering Physics", "Engineering Mathematics - I", "Basic Electrical Engineering", "Programming for Problem Solving", "Technical English"],
    2: ["Engineering Chemistry", "Engineering Mathematics - II", "Basic Electronics Engineering", "Engineering Mechanics", "Environmental Studies"],
    3: ["Electric Circuit Analysis", "Electrical Machines - I", "Analog Electronics", "Electromagnetic Fields"],
    4: ["Electrical Machines - II", "Power Systems - I", "Digital Electronics", "Control Systems"],
    5: ["Power Electronics", "Power Systems - II", "Microprocessors", "Electrical Measurements & Instrumentation"],
    6: ["Power System Protection", "Electric Drives", "Renewable Energy Sources", "High Voltage Engineering"],
    7: ["Utilization of Electrical Energy", "Power Quality", "Smart Grid", "Industrial Automation"],
    8: ["Major Project", "Industrial Training"]
  },
  bca: {
    1: ["Fundamentals of Computer & IT", "Programming in C", "Basic Mathematics", "English & Communication"],
    2: ["Data Structures using C", "Digital Computer Fundamentals", "Discrete Mathematics", "Environmental Studies"],
    3: ["Web Technologies", "Database Management Systems", "Object Oriented Programming in C++", "Computer Organization"],
    4: ["Java Programming", "Operating Systems", "Software Engineering", "Computer Networks"],
    5: ["Python Programming", "Mobile Application Development", "Information Security", "E-Commerce"],
    6: ["Cloud Computing", "Artificial Intelligence", "Major Project", "Cyber Law & Ethics"]
  },
  bba: {
    1: ["Principles of Management", "Business Economics", "Financial Accounting", "Business Communication"],
    2: ["Organizational Behaviour", "Business Statistics", "Business Law", "Marketing Management"],
    3: ["Human Resource Management", "Cost Accounting", "Management Information Systems", "Business Environment"],
    4: ["Financial Management", "Research Methodology", "Operations Management", "Digital Marketing"],
    5: ["Strategic Management", "International Business", "Business Analytics", "Consumer Behaviour"],
    6: ["Entrepreneurship Development", "Business Ethics & CSR", "Project Report & Viva"]
  },
  bcom: {
    1: ["Financial Accounting", "Business Law", "Micro Economics", "Business Organization & Management"],
    2: ["Corporate Accounting", "Corporate Laws", "Macro Economics", "Business Statistics"],
    3: ["Cost Accounting", "Income Tax Law & Practice", "Principles of Marketing", "Business Mathematics"],
    4: ["Management Accounting", "Auditing & Corporate Governance", "Financial Markets", "Indian Economy"],
    5: ["Financial Management", "Goods & Services Tax (GST)", "International Finance", "Banking Operations"],
    6: ["E-Commerce", "Security Analysis & Portfolio Management", "Research Project"]
  },
  bpharma: {
    1: ["Human Anatomy and Physiology - I", "Pharmaceutical Analysis - I", "Pharmaceutics - I", "Pharmaceutical Inorganic Chemistry"],
    2: ["Human Anatomy and Physiology - II", "Pharmaceutical Organic Chemistry - I", "Biochemistry", "Pathophysiology"],
    3: ["Pharmaceutical Organic Chemistry - II", "Physical Pharmaceutics - I", "Pharmaceutical Microbiology", "Pharmaceutical Engineering"],
    4: ["Pharmaceutical Organic Chemistry - III", "Medicinal Chemistry - I", "Physical Pharmaceutics - II", "Pharmacology - I", "Pharmacognosy - I"],
    5: ["Medicinal Chemistry - II", "Industrial Pharmacy - I", "Pharmacology - II", "Pharmacognosy - II"],
    6: ["Medicinal Chemistry - III", "Pharmacology - III", "Herbal Drug Technology", "Biopharmaceutics"],
    7: ["Instrumental Methods of Analysis", "Industrial Pharmacy - II", "Pharmacy Practice", "Novel Drug Delivery Systems"],
    8: ["Biostatistics and Research", "Social and Preventive Pharmacy", "Project Work"]
  },
  law: {
    1: ["General Principles of Contract - I", "Constitutional Law - I", "Law of Torts", "Legal Method"],
    2: ["Special Contracts - II", "Constitutional Law - II", "Family Law - I", "Law of Crimes (IPC)"],
    3: ["Family Law - II", "Jurisprudence (Legal Theory)", "Law of Evidence", "Civil Procedure Code"],
    4: ["Criminal Procedure Code", "Administrative Law", "Property Law", "Company Law"],
    5: ["Public International Law", "Labour & Industrial Law - I", "Environmental Law", "Human Rights Law"],
    6: ["Labour & Industrial Law - II", "Taxation Law", "Intellectual Property Rights", "Alternative Dispute Resolution"],
    7: ["Banking & Insurance Law", "Cyber Law", "Professional Ethics", "Drafting, Pleading & Conveyancing"],
    8: ["Moot Court Exercise", "Internship", "Arbitration & Conciliation"],
    9: ["Land Laws", "Competition Law", "Humanitarian & Refugee Law"],
    10: ["Dissertation", "Legal Aid Clinic", "Viva-Voce"]
  },
  bsc_agri: {
    1: ["Fundamentals of Agronomy", "Fundamentals of Genetics", "Fundamentals of Soil Science", "Fundamentals of Horticulture"],
    2: ["Fundamentals of Agricultural Economics", "Agricultural Microbiology", "Soil and Water Conservation", "Plant Pathogens"],
    3: ["Crop Production Technology - I (Kharif Crops)", "Agricultural Finance and Cooperation", "Farm Machinery and Power"],
    4: ["Crop Production Technology - II (Rabi Crops)", "Production Technology for Vegetables and Spices", "Renewable Energy"],
    5: ["Principles of Integrated Pest and Disease Management", "Manures, Fertilizers and Soil Fertility Management"],
    6: ["Farming System & Sustainable Agriculture", "Post-harvest Management of Fruits and Vegetables"],
    7: ["Rural Agricultural Work Experience (RAWE)", "Agro-industrial Attachment"],
    8: ["Experiential Learning Programme (ELP)", "Commercial Agriculture Project"]
  },
  diploma: {
    1: ["Applied Physics - I", "Applied Chemistry", "Applied Mathematics - I", "Communication Skills - I"],
    2: ["Applied Physics - II", "Applied Mathematics - II", "Engineering Drawing", "General Workshop Practice"],
    3: ["Applied Mechanics", "Basic Electrical & Electronics", "Fluid Mechanics", "Computer Applications"],
    4: ["Manufacturing Technology", "Thermal Engineering", "Theory of Machines", "Strength of Materials"],
    5: ["Industrial Management & Safety", "Design of Machine Elements", "Advanced Manufacturing"],
    6: ["Major Project", "Industrial Training & Viva"]
  }
};

function getCurriculumSubjects(branchObj, semesterNum) {
  if (!branchObj) return [];
  const bId = (branchObj.id || "").toLowerCase();
  const bCode = (branchObj.code || "").toLowerCase();
  const s = Number(semesterNum);

  if (
    bId === "cse" || bId === "cys" || bId === "aiml" || bId === "cloud" ||
    bId === "fullstack" || bId === "ds" || bId === "robotics" ||
    bCode.includes("cse") || bCode.includes("cys") || bCode.includes("data science")
  ) {
    return (CURRICULUM_REGISTRY.cse_core && CURRICULUM_REGISTRY.cse_core[s]) || [];
  }
  if (bId === "me" || bId === "dip_me" || /\bme\b/.test(bCode) || bCode.includes("mechanical")) {
    return (CURRICULUM_REGISTRY.me && CURRICULUM_REGISTRY.me[s]) || [];
  }
  if (bId === "ce" || bCode.includes("civil")) {
    return (CURRICULUM_REGISTRY.ce && CURRICULUM_REGISTRY.ce[s]) || [];
  }
  if (bId === "ece" || bCode.includes("ece") || bCode.includes("electronics")) {
    return (CURRICULUM_REGISTRY.ece && CURRICULUM_REGISTRY.ece[s]) || [];
  }
  if (bId === "ee" || bCode.includes("electrical")) {
    return (CURRICULUM_REGISTRY.ee && CURRICULUM_REGISTRY.ee[s]) || [];
  }
  if (bId.startsWith("bca") || bCode.includes("bca")) {
    return (CURRICULUM_REGISTRY.bca && CURRICULUM_REGISTRY.bca[s]) || [];
  }
  if (bId.startsWith("bba") || bCode.includes("bba")) {
    return (CURRICULUM_REGISTRY.bba && CURRICULUM_REGISTRY.bba[s]) || [];
  }
  if (bId.startsWith("bcom") || bCode.includes("b.com")) {
    return (CURRICULUM_REGISTRY.bcom && CURRICULUM_REGISTRY.bcom[s]) || [];
  }
  if (bId.includes("pharma") || bCode.includes("pharma")) {
    return (CURRICULUM_REGISTRY.bpharma && CURRICULUM_REGISTRY.bpharma[s]) || [];
  }
  if (bId.includes("llb") || bCode.includes("llb") || bCode.includes("law")) {
    return (CURRICULUM_REGISTRY.law && CURRICULUM_REGISTRY.law[s]) || [];
  }
  if (bId.includes("agri") || bCode.includes("agri")) {
    return (CURRICULUM_REGISTRY.bsc_agri && CURRICULUM_REGISTRY.bsc_agri[s]) || [];
  }
  if (bId.startsWith("dip") || bCode.includes("diploma")) {
    return (CURRICULUM_REGISTRY.diploma && CURRICULUM_REGISTRY.diploma[s]) || [];
  }
  return [];
}

function getDeptForBranch(branchObj) {
  if (!branchObj) return null;
  return DEPARTMENTS.find((d) => d.branches.some((b) => b.id === branchObj.id || b.code === branchObj.code)) || DEPARTMENTS[0];
}

const FOLDER_SVG = `
<svg viewBox="0 0 24 24" width="22" height="22" fill="#EAB308" stroke="#CA8A04" stroke-width="0.5" style="flex-shrink:0; display:inline-block; vertical-align:middle;">
  <path d="M2.5 5.5A1.5 1.5 0 0 1 4 4h4.379a1.5 1.5 0 0 1 1.06.44l1.622 1.62A1.5 1.5 0 0 0 12.12 6.5H20a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V5.5z"/>
</svg>
`;

const state = {
  allPapers: [],        // approved resources
  papers: [],           // currently visible list in cards/search
  branches: DEFAULT_BRANCHES,
  types: DEFAULT_TYPES,
  semesters: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  isAdmin: false,
  adminEmail: "",
  adminDiscovered: false,
  pendingCount: 0,
  requestsCount: 0,
  pendingPapers: [],
  feedbackRequests: [],
  adminOverview: null,
  trafficStats: null,
  trafficMetric: "visitors",
  highlightSemGaps: true,
  typeBreakdown: [],
  semesterBreakdown: [],
  recentUploads: [],
  recentRequests: [],
  systemHealth: null,
  recentAttempts: [],
  selectedPendingIds: new Set(),
  pendingFilterQ: "",
  libraryFilterQ: "",
  libraryFilterType: "all",
  libraryVisibleLimit: 100,
  requestFilter: "all",
  activeAdminTab: "dashboard",
  filters: {
    branch: "all",
    semester: "",
    type: "",
    q: "",
  },
  subject: "",
  viewMode: "folders",  // default to folder directory mode
  folderLevel: "root",  // "root", "dept", "branch", "semester", "subject", "category"
  folderDept: null,
  folderBranch: null,
  folderSem: null,
  folderSubject: null,
  folderCategoryKey: null,
  folderCategoryName: null,
};

const el = (id) => document.getElementById(id);
const rootStyles = getComputedStyle(document.documentElement);
const cssVar = (name) => rootStyles.getPropertyValue(name).trim();

// ---------------------------------------------------------------------
// Pure Dark Theme Engine (Permanent Dark Mode Only)
// ---------------------------------------------------------------------
function initTheme() {
  document.documentElement.setAttribute("data-theme", "dark");
  localStorage.setItem("vault_theme", "dark");
}

// ---------------------------------------------------------------------
// Toast Notification Utility
// ---------------------------------------------------------------------
function showToast(message, type = "success") {
  const container = el("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === "success" ? "✓" : "⚠"}</span>
    <span class="toast-msg">${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(40px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 4200);
}

// ---------------------------------------------------------------------
// Performance Debounce Utility
// ---------------------------------------------------------------------
function debounce(fn, delay = 160) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ---------------------------------------------------------------------
// API Helper
// ---------------------------------------------------------------------
async function api(path, options = {}) {
  const headers = {};
  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(path, {
    credentials: "same-origin",
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed.");
  return data;
}

// ---------------------------------------------------------------------
// Helper: Matches Branch (with Word-Boundary Alias Matching)
// ---------------------------------------------------------------------
function hasWordToken(haystack, needle) {
  if (!haystack || !needle) return false;
  const escaped = needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(haystack);
}

function matchesBranch(paperBranch, branchObj) {
  if (!paperBranch || !branchObj) return false;
  if (branchObj.id === "all") return true;
  const pb = paperBranch.toLowerCase().trim();
  const bId = branchObj.id.toLowerCase().trim();
  const bCode = (branchObj.code || "").toLowerCase().trim();
  const bName = (branchObj.name || "").toLowerCase().trim();

  // 1. Direct equality
  if (pb === bId || pb === bCode || pb === bName) return true;

  // 2. Check branch aliases using whole-word boundaries (prevents "ce" matching "science" or "me" matching "management")
  if (branchObj.aliases && branchObj.aliases.length > 0) {
    if (branchObj.aliases.some((a) => {
      const al = a.toLowerCase().trim();
      return pb === al || hasWordToken(pb, al) || (pb.length >= 2 && hasWordToken(al, pb));
    })) {
      return true;
    }
  }

  // 3. Safe token-boundary fallback
  return (
    hasWordToken(bCode, pb) ||
    hasWordToken(pb, bCode) ||
    hasWordToken(bName, pb) ||
    hasWordToken(pb, bId)
  );
}

// ---------------------------------------------------------------------
// Normalize Paper Objects & File Type Detection
// ---------------------------------------------------------------------
function normalizePaper(p) {
  const rawType = (p.type || p.paper_type || "pyq").toLowerCase();
  let typeKey = "pyq";
  if (rawType.includes("mid")) typeKey = "mid";
  else if (rawType.includes("end") || rawType.includes("ent")) typeKey = "ent";
  else if (rawType.includes("mft")) typeKey = "mft";
  else if (rawType.includes("note")) typeKey = "notes";
  else if (rawType.includes("syl")) typeKey = "syl";
  else if (rawType.includes("tut")) typeKey = "tut";
  else if (rawType.includes("lab")) typeKey = "lab";
  else if (TYPE_SHORT[rawType]) typeKey = rawType;

  // File extension detector
  const filename = (p.original_name || p.filename || "").toLowerCase();
  let fileType = "pdf";
  let fileClass = "tag-pdf";
  if (filename.endsWith(".doc") || filename.endsWith(".docx")) {
    fileType = "docx";
    fileClass = "tag-doc";
  } else if (filename.endsWith(".ppt") || filename.endsWith(".pptx")) {
    fileType = "pptx";
    fileClass = "tag-ppt";
  } else if (filename.endsWith(".png") || filename.endsWith(".jpg") || filename.endsWith(".jpeg") || filename.endsWith(".webp")) {
    fileType = "img";
    fileClass = "tag-img";
  }

  // Preview URL
  let previewUrl = p.filename;
  if (!previewUrl.startsWith("http://") && !previewUrl.startsWith("https://")) {
    previewUrl = `/uploads/${encodeURIComponent(p.filename)}`;
  }

  return {
    ...p,
    type: typeKey,
    fileType: fileType.toUpperCase(),
    fileClass: fileClass,
    previewUrl: previewUrl,
    semester: Number(p.semester),
    code: p.code || "",
    branch: p.branch || "CSE",
    contributor_name: p.contributor_name || "Campus Community",
    downloads: Number(p.downloads || 0),
  };
}

function getInitials(name) {
  if (!name) return "QU";
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

// ---------------------------------------------------------------------
// Determine Resource Category for Subject Folder Organization
// ---------------------------------------------------------------------
function getPaperCategory(p) {
  const rawType = (p.type || p.paper_type || "").toLowerCase().trim();
  const title = (p.title || "").toLowerCase();

  // 1. End-Term Exams (highest priority for exam prep)
  if (rawType === "ent" || rawType === "end" || title.includes("end sem") || title.includes("end-term") || title.includes("endterm") || /\bend\b/.test(title)) {
    return { key: "ent", name: "End-Term Exams", order: 1 };
  }
  // 2. Mid-Term Exams
  if (rawType === "mid" || title.includes("mid sem") || title.includes("mid-term") || title.includes("midterm") || /\bmid\b/.test(title)) {
    return { key: "mid", name: "Mid-Term Exams", order: 2 };
  }
  // 3. MFT (Mid Final Term)
  if (rawType === "mft" || title.includes("mft")) {
    return { key: "mft", name: "MFT (Mid Final Term)", order: 3 };
  }
  // 4. Tutorials & Assignments
  if (rawType === "tut" || rawType === "assignment" || title.includes("tutorial") || title.includes("assignment")) {
    return { key: "tut", name: "Tutorials & Assignments", order: 4 };
  }
  // 5. Notes & Study Material
  if (rawType === "notes" || rawType === "note" || title.includes("notes") || title.includes("lecture")) {
    return { key: "notes", name: "Notes & Study Material", order: 5 };
  }
  // 6. Syllabus & Course Guides
  if (rawType === "syl" || rawType === "syllabus" || title.includes("syllabus") || (title.startsWith("#") && !title.includes("sem") && !title.includes("mft") && !title.includes("tut") && !title.includes("assignment") && !title.includes("lab"))) {
    return { key: "syl", name: "Syllabus & Course Guides", order: 6 };
  }
  // 7. Lab Manuals
  if (rawType === "lab" || title.includes("lab manual") || title.includes("lab")) {
    return { key: "lab", name: "Lab Manuals", order: 7 };
  }
  // 8. Previous Year Questions (PYQs)
  if (rawType === "pyq" || title.includes("pyq") || title.includes("question paper")) {
    return { key: "pyq", name: "Previous Year Questions (PYQs)", order: 8 };
  }

  return { key: "other", name: "Other Resources", order: 9 };
}

// ---------------------------------------------------------------------
// Fetch All Papers & Update Live Stats
// ---------------------------------------------------------------------
async function fetchAllPapers() {
  try {
    const data = await api("/api/papers");
    const rawList = Array.isArray(data) ? data : (data.papers || []);
    state.allPapers = rawList.map(normalizePaper);
    if (typeof data.pending_count === "number") {
      state.pendingCount = data.pending_count;
      updatePendingBadge();
    }
    updateStats();
    renderFolderDirectory();
  } catch (err) {
    console.error("Failed to load papers:", err);
    state.allPapers = [];
  }
}

const EXCLUDED_CONTRIBUTORS = new Set([
  "",
  "anonymous",
  "campus community",
  "admin",
  "administrator",
  "quantum admin",
  "system",
  "official",
]);

function isHallOfFameEligible(p) {
  if (!p || Number(p.uploaded_by_admin || 0) === 1) return false;
  const name = (p.contributor_name || "").trim().toLowerCase();
  return !EXCLUDED_CONTRIBUTORS.has(name);
}

function updateStats() {
  const totalPapers = state.allPapers.length;
  const activeBranches = new Set(state.allPapers.map((p) => (p.branch || "").toUpperCase())).size;
  const uniqueContributors = new Set(
    state.allPapers
      .filter(isHallOfFameEligible)
      .map((p) => (p.contributor_name || "").trim().toLowerCase())
  ).size;

  if (el("statPapers")) el("statPapers").textContent = totalPapers;
  if (el("statBranches")) el("statBranches").textContent = DEPARTMENTS.length;
  if (el("statContributors")) el("statContributors").textContent = uniqueContributors;

  // Update dynamic footer timestamp
  const tsEl = el("lastUpdatedTimestamp");
  if (tsEl) {
    const now = new Date();
    tsEl.textContent = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }) + ", " + now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }) + " IST";
  }
}

function updatePendingBadge() {
  const badge = el("pendingBadge");
  if (!badge) return;
  if (state.pendingCount > 0) {
    badge.textContent = state.pendingCount;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
  if (el("adminPendingCount")) el("adminPendingCount").textContent = state.pendingCount;
}

// ---------------------------------------------------------------------
// Folder Directory Explorer (Faithfully Structured per University Faculties)
// ---------------------------------------------------------------------
function renderFolderDirectory() {
  const listEl = el("folderTreeList");
  const breadcrumbEl = el("folderBreadcrumb");
  const upBtn = el("folderUpBtn");
  if (!listEl || !breadcrumbEl) return;

  if (upBtn) {
    if (state.folderLevel === "root") {
      upBtn.classList.add("hidden");
    } else {
      upBtn.classList.remove("hidden");
    }
  }

  listEl.innerHTML = "";

  if (state.folderLevel === "root") {
    breadcrumbEl.innerHTML = `<span class="crumb-active">pyqs</span>`;

    const fragment = document.createDocumentFragment();
    DEPARTMENTS.forEach((dept) => {
      // Calculate total files in this department across all its branches
      const deptPapersCount = state.allPapers.filter((p) =>
        dept.branches.some((b) => matchesBranch(p.branch, b))
      ).length;

      const row = document.createElement("div");
      row.className = "folder-row-item";
      row.innerHTML = `
        <div class="folder-left-content">
          ${FOLDER_SVG}
          <span class="folder-name-text">${escapeHtml(dept.name)}</span>
        </div>
        <div class="folder-right-content">
          <span class="folder-file-count">${dept.branches.length} ${dept.branches.length === 1 ? 'program' : 'programs'} &bull; ${deptPapersCount} ${deptPapersCount === 1 ? 'file' : 'files'}</span>
          <span class="folder-row-chevron">&rsaquo;</span>
        </div>
      `;
      row.addEventListener("click", () => {
        state.folderLevel = "dept";
        state.folderDept = dept;
        renderFolderDirectory();
      });
      fragment.appendChild(row);
    });
    listEl.appendChild(fragment);

  } else if (state.folderLevel === "dept") {
    const dept = state.folderDept || DEPARTMENTS[0];
    breadcrumbEl.innerHTML = `
      <span class="crumb-link" onclick="goToFolderLevel('root')">pyqs</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-active">${escapeHtml(dept.name)}</span>
    `;

    const fragment = document.createDocumentFragment();
    dept.branches.forEach((b) => {
      const count = state.allPapers.filter((p) => matchesBranch(p.branch, b)).length;
      const row = document.createElement("div");
      row.className = "folder-row-item";
      row.innerHTML = `
        <div class="folder-left-content">
          ${FOLDER_SVG}
          <span class="folder-name-text">${escapeHtml(b.code || b.name)}</span>
        </div>
        <div class="folder-right-content">
          <span class="folder-file-count">${count} ${count === 1 ? 'file' : 'files'}</span>
          <span class="folder-row-chevron">&rsaquo;</span>
        </div>
      `;
      row.addEventListener("click", () => {
        state.folderLevel = "branch";
        state.folderBranch = b;
        renderFolderDirectory();
      });
      fragment.appendChild(row);
    });
    listEl.appendChild(fragment);

  } else if (state.folderLevel === "branch") {
    const b = state.folderBranch;
    const dept = state.folderDept || getDeptForBranch(b);
    breadcrumbEl.innerHTML = `
      <span class="crumb-link" onclick="goToFolderLevel('root')">pyqs</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      ${dept ? `<span class="crumb-link" onclick="goToFolderLevel('dept')">${escapeHtml(dept.name)}</span><span style="color:#71717A;margin:0 4px;">/</span>` : ""}
      <span class="crumb-active">${escapeHtml(b.code || b.name)}</span>
    `;

    const totalSemesters = b.semesters || 8;
    const semList = Array.from({ length: totalSemesters }, (_, i) => i + 1);

    const fragment = document.createDocumentFragment();
    semList.forEach((s) => {
      const count = state.allPapers.filter(
        (p) => matchesBranch(p.branch, b) && Number(p.semester) === Number(s)
      ).length;
      const row = document.createElement("div");
      row.className = "folder-row-item";
      row.innerHTML = `
        <div class="folder-left-content">
          ${FOLDER_SVG}
          <span class="folder-name-text">SEMESTER ${s}</span>
        </div>
        <div class="folder-right-content">
          <span class="folder-file-count">${count} ${count === 1 ? 'item' : 'items'}</span>
          <span class="folder-row-chevron">&rsaquo;</span>
        </div>
      `;
      row.addEventListener("click", () => {
        state.folderLevel = "semester";
        state.folderSem = s;
        renderFolderDirectory();
      });
      fragment.appendChild(row);
    });
    listEl.appendChild(fragment);

  } else if (state.folderLevel === "semester") {
    const b = state.folderBranch;
    const s = state.folderSem;
    const dept = state.folderDept || getDeptForBranch(b);
    breadcrumbEl.innerHTML = `
      <span class="crumb-link" onclick="goToFolderLevel('root')">pyqs</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      ${dept ? `<span class="crumb-link" onclick="goToFolderLevel('dept')">${escapeHtml(dept.name)}</span><span style="color:#71717A;margin:0 4px;">/</span>` : ""}
      <span class="crumb-link" onclick="goToFolderLevel('branch')">${escapeHtml(b.code || b.name)}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-active">SEMESTER ${s}</span>
    `;

    const semPapers = state.allPapers.filter(
      (p) => matchesBranch(p.branch, b) && Number(p.semester) === Number(s)
    );

    // Group papers by unique subject names
    const subjectsMap = new Map();

    // 1. Add curriculum subjects for this branch and semester
    const curriculumSubjects = getCurriculumSubjects(b, s);
    curriculumSubjects.forEach((subj) => {
      subjectsMap.set(subj.toLowerCase(), { name: subj, count: 0 });
    });

    // 2. Merge uploaded papers from database
    semPapers.forEach((p) => {
      const subj = (p.subject || "").trim();
      if (!subj) return;
      const key = subj.toLowerCase();
      if (!subjectsMap.has(key)) {
        subjectsMap.set(key, { name: subj, count: 0 });
      }
      subjectsMap.get(key).count++;
    });

    const subjectsList = Array.from(subjectsMap.values());

    if (subjectsList.length === 0) {
      const emptyRow = document.createElement("div");
      emptyRow.className = "folder-empty-row";
      emptyRow.innerHTML = `
        <div>📁 No subjects or papers uploaded yet for <strong>${escapeHtml(b.code)} Semester ${s}</strong>.</div>
        <button type="button" class="btn-contribute-mini">+ Contribute First Paper</button>
      `;
      const btn = emptyRow.querySelector(".btn-contribute-mini");
      if (btn) btn.addEventListener("click", () => openUploadForContext(b.code, s));
      listEl.appendChild(emptyRow);
    } else {
      // Sort subjects: subjects with files first, then alphabetically
      const fragment = document.createDocumentFragment();
      subjectsList.sort((x, y) => (y.count - x.count) || x.name.localeCompare(y.name)).forEach((sub) => {
        const row = document.createElement("div");
        row.className = "folder-row-item";
        row.innerHTML = `
          <div class="folder-left-content">
            ${FOLDER_SVG}
            <span class="folder-name-text">${escapeHtml(sub.name.toUpperCase())}</span>
          </div>
          <div class="folder-right-content">
            <span class="folder-file-count">${sub.count} ${sub.count === 1 ? 'file' : 'files'}</span>
            <span class="folder-row-chevron">&rsaquo;</span>
          </div>
        `;
        row.addEventListener("click", () => {
          state.folderLevel = "subject";
          state.folderSubject = sub.name;
          renderFolderDirectory();
        });
        fragment.appendChild(row);
      });
      listEl.appendChild(fragment);
    }

  } else if (state.folderLevel === "subject") {
    const b = state.folderBranch;
    const s = state.folderSem;
    const subj = state.folderSubject;
    const dept = state.folderDept || getDeptForBranch(b);

    breadcrumbEl.innerHTML = `
      <span class="crumb-link" onclick="goToFolderLevel('root')">pyqs</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      ${dept ? `<span class="crumb-link" onclick="goToFolderLevel('dept')">${escapeHtml(dept.name)}</span><span style="color:#71717A;margin:0 4px;">/</span>` : ""}
      <span class="crumb-link" onclick="goToFolderLevel('branch')">${escapeHtml(b.code || b.name)}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-link" onclick="goToFolderLevel('semester')">SEMESTER ${s}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-active">${escapeHtml(subj)}</span>
    `;

    const subjectPapers = state.allPapers.filter(
      (p) => matchesBranch(p.branch, b) &&
             Number(p.semester) === Number(s) &&
             p.subject && p.subject.toLowerCase() === subj.toLowerCase()
    );

    if (subjectPapers.length === 0) {
      const emptyRow = document.createElement("div");
      emptyRow.className = "folder-empty-row";
      emptyRow.innerHTML = `
        <div>📁 No files uploaded yet for <strong>${escapeHtml(subj)}</strong>.</div>
        <p style="font-size:12px;color:var(--text-muted);margin:0;">Be the first student to upload a question paper or notes for this subject.</p>
        <button type="button" class="btn-contribute-mini">+ Contribute Paper for this Subject</button>
      `;
      const btn = emptyRow.querySelector(".btn-contribute-mini");
      if (btn) btn.addEventListener("click", () => openUploadForContext(b.code, s, subj));
      listEl.appendChild(emptyRow);
    } else {
      // Group papers into categories (folders based on what PDFs are inside)
      const categoriesMap = new Map();
      subjectPapers.forEach((p) => {
        const cat = getPaperCategory(p);
        if (!categoriesMap.has(cat.key)) {
          categoriesMap.set(cat.key, {
            key: cat.key,
            name: cat.name,
            order: cat.order,
            count: 0
          });
        }
        categoriesMap.get(cat.key).count++;
      });

      const categoriesList = Array.from(categoriesMap.values()).sort(
        (a, b) => a.order - b.order || a.name.localeCompare(b.name)
      );

      // Render category folders
      const fragment = document.createDocumentFragment();
      categoriesList.forEach((cat) => {
        const row = document.createElement("div");
        row.className = "folder-row-item";
        row.innerHTML = `
          <div class="folder-left-content">
            ${FOLDER_SVG}
            <span class="folder-name-text">${escapeHtml(cat.name)}</span>
          </div>
          <div class="folder-right-content">
            <span class="folder-file-count">${cat.count} ${cat.count === 1 ? 'file' : 'files'}</span>
            <span class="folder-row-chevron">&rsaquo;</span>
          </div>
        `;
        row.addEventListener("click", () => {
          state.folderLevel = "category";
          state.folderCategoryKey = cat.key;
          state.folderCategoryName = cat.name;
          renderFolderDirectory();
        });
        fragment.appendChild(row);
      });

      // Also provide an "All Resources" folder option if multiple categories exist
      if (categoriesList.length > 1) {
        const allRow = document.createElement("div");
        allRow.className = "folder-row-item";
        allRow.innerHTML = `
          <div class="folder-left-content">
            ${FOLDER_SVG}
            <span class="folder-name-text">All Resources (${escapeHtml(subj)})</span>
          </div>
          <div class="folder-right-content">
            <span class="folder-file-count">${subjectPapers.length} ${subjectPapers.length === 1 ? 'file' : 'files'}</span>
            <span class="folder-row-chevron">&rsaquo;</span>
          </div>
        `;
        allRow.addEventListener("click", () => {
          state.folderLevel = "category";
          state.folderCategoryKey = "all";
          state.folderCategoryName = `All Resources (${subj})`;
          renderFolderDirectory();
        });
        fragment.appendChild(allRow);
      }
      listEl.appendChild(fragment);
    }

  } else if (state.folderLevel === "category") {
    const b = state.folderBranch;
    const s = state.folderSem;
    const subj = state.folderSubject;
    const catKey = state.folderCategoryKey;
    const catName = state.folderCategoryName;
    const dept = state.folderDept || getDeptForBranch(b);

    breadcrumbEl.innerHTML = `
      <span class="crumb-link" onclick="goToFolderLevel('root')">pyqs</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      ${dept ? `<span class="crumb-link" onclick="goToFolderLevel('dept')">${escapeHtml(dept.name)}</span><span style="color:#71717A;margin:0 4px;">/</span>` : ""}
      <span class="crumb-link" onclick="goToFolderLevel('branch')">${escapeHtml(b.code || b.name)}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-link" onclick="goToFolderLevel('semester')">SEMESTER ${s}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-link" onclick="goToFolderLevel('subject')">${escapeHtml(subj)}</span>
      <span style="color:#71717A;margin:0 4px;">/</span>
      <span class="crumb-active">${escapeHtml(catName)}</span>
    `;

    const subjectPapers = state.allPapers.filter(
      (p) => matchesBranch(p.branch, b) &&
             Number(p.semester) === Number(s) &&
             p.subject && p.subject.toLowerCase() === subj.toLowerCase()
    );

    let categoryPapers = [];
    if (catKey === "all") {
      categoryPapers = [...subjectPapers];
    } else {
      categoryPapers = subjectPapers.filter((p) => getPaperCategory(p).key === catKey);
    }

    if (categoryPapers.length === 0) {
      const emptyRow = document.createElement("div");
      emptyRow.className = "folder-empty-row";
      emptyRow.innerHTML = `
        <div>📁 No files found in <strong>${escapeHtml(catName)}</strong>.</div>
        <button type="button" class="btn-contribute-mini">+ Contribute Paper</button>
      `;
      const btn = emptyRow.querySelector(".btn-contribute-mini");
      if (btn) btn.addEventListener("click", () => openUploadForContext(b.code, s, subj, catKey));
      listEl.appendChild(emptyRow);
    } else {
      categoryPapers.sort((a, b) => (b.title || "").localeCompare(a.title || ""));
      const fragment = document.createDocumentFragment();
      categoryPapers.forEach((p) => {
        fragment.appendChild(createPaperRow(p));
      });
      listEl.appendChild(fragment);
      bindPaperEvents(listEl);
    }
  }
}

window.goToFolderLevel = function(level) {
  if (level === "root") {
    state.folderLevel = "root";
    state.folderDept = null;
    state.folderBranch = null;
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (level === "dept") {
    state.folderLevel = "dept";
    state.folderBranch = null;
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (level === "branch") {
    state.folderLevel = "branch";
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (level === "semester") {
    state.folderLevel = "semester";
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (level === "subject") {
    state.folderLevel = "subject";
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  }
  renderFolderDirectory();
};

function handleFolderUp() {
  if (state.folderLevel === "category") {
    state.folderLevel = "subject";
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (state.folderLevel === "subject") {
    state.folderLevel = "semester";
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (state.folderLevel === "semester") {
    state.folderLevel = "branch";
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (state.folderLevel === "branch") {
    state.folderLevel = "dept";
    state.folderBranch = null;
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  } else if (state.folderLevel === "dept") {
    state.folderLevel = "root";
    state.folderDept = null;
    state.folderBranch = null;
    state.folderSem = null;
    state.folderSubject = null;
    state.folderCategoryKey = null;
    state.folderCategoryName = null;
  }
  renderFolderDirectory();
}

window.handleFolderUp = handleFolderUp;

// ---------------------------------------------------------------------
// Minimalist Paper Row Renderer (Matching Screenshot Style)
// ---------------------------------------------------------------------
function createPaperRow(p) {
  const row = document.createElement("div");
  row.className = "paper-item-row";
  const typeBadge = TYPE_SHORT[p.type] || p.type.toUpperCase();

  const isAdminUpload = Number(p.uploaded_by_admin || 0) === 1 || (p.contributor_name || "").trim().toLowerCase() === "admin";
  const contributorMetaHtml = isAdminUpload
    ? `<span class="paper-contributor-tag">&bull; Official Archive</span>`
    : `<span class="paper-contributor-tag">&bull; Shared by <strong>${escapeHtml(p.contributor_name)}</strong></span>`;

  row.innerHTML = `
    <div class="paper-item-main">
      <span class="paper-file-tag ${p.fileClass}">${p.fileType}</span>
      <div class="paper-content-col">
        <div class="paper-row-title">${escapeHtml(p.title)}</div>
        <div class="paper-row-meta">
          <span>${escapeHtml(p.subject)}</span>
          ${p.code ? `<span>&bull; ${escapeHtml(p.code)}</span>` : ""}
          <span>&bull; Sem ${p.semester}</span>
          ${contributorMetaHtml}
        </div>
      </div>
    </div>
    <div class="paper-item-actions">
      <a href="${p.previewUrl}" target="_blank" rel="noopener noreferrer" class="btn-preview" title="Preview in browser">
        Preview ↗
      </a>
      <a href="/api/download/${p.id}" class="btn-download" download title="Direct file download">
        Download ↓
      </a>
      ${state.isAdmin ? `
        <button class="btn btn-outline btn-sm" data-edit="${p.id}">Edit</button>
        <button class="btn btn-danger btn-sm" data-delete="${p.id}">&times;</button>
      ` : ""}
    </div>
  `;
  return row;
}

function bindPaperEvents(container) {
  if (state.isAdmin) {
    container.querySelectorAll("[data-delete]").forEach((btn) => {
      btn.addEventListener("click", () => deletePaper(btn.dataset.delete));
    });
    container.querySelectorAll("[data-edit]").forEach((btn) => {
      btn.addEventListener("click", () => openEditModal(btn.dataset.edit));
    });
  }
}

// ---------------------------------------------------------------------
// Live Search Engine
// ---------------------------------------------------------------------
function handleSearch(query) {
  const q = query.trim().toLowerCase();
  state.filters.q = q;

  const clearBtn = el("clearSearchBtn");
  if (clearBtn) clearBtn.classList.toggle("hidden", !q);

  const folderView = el("folderDirectoryView");
  const papersGrid = el("papersGrid");
  const empty = el("emptyState");

  if (!q) {
    if (folderView) folderView.classList.remove("hidden");
    if (papersGrid) papersGrid.classList.add("hidden");
    if (empty) empty.classList.add("hidden");
    renderFolderDirectory();
    return;
  }

  // In search mode:
  if (folderView) folderView.classList.add("hidden");
  if (papersGrid) papersGrid.classList.remove("hidden");

  // Check if search query reveals admin access
  const isAdminQuery = (
    q === "admin" ||
    q === "/admin" ||
    q === "admin login" ||
    q === "admin portal" ||
    q === "portal" ||
    q === "login" ||
    (q.includes("@") && (q.includes("admin") || q.includes("gmail") || q.includes("college")))
  );

  if (isAdminQuery) {
    state.adminDiscovered = true;
    if (el("adminBtn") && !state.isAdmin) el("adminBtn").classList.remove("hidden");
  }

  const matches = state.allPapers.filter((p) => {
    return (
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.subject && p.subject.toLowerCase().includes(q)) ||
      (p.code && p.code.toLowerCase().includes(q)) ||
      (p.branch && p.branch.toLowerCase().includes(q)) ||
      (p.contributor_name && p.contributor_name.toLowerCase().includes(q))
    );
  });

  papersGrid.innerHTML = "";

  // Render Admin Portal access card if admin intent detected
  if (isAdminQuery) {
    const callout = document.createElement("div");
    callout.className = "admin-search-callout";
    callout.innerHTML = `
      <div class="admin-search-callout-left">
        <div class="admin-search-callout-icon">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>
        <div>
          <div class="admin-search-callout-title">Admin Moderation Portal</div>
          <div class="admin-search-callout-desc">Authorized administrators can sign in to moderate uploads and manage papers.</div>
        </div>
      </div>
      <button type="button" class="admin-search-callout-btn" id="adminSearchLoginBtn">
        ${state.isAdmin ? "Open Dashboard" : "Sign In"}
      </button>
    `;
    const calloutBtn = callout.querySelector("#adminSearchLoginBtn");
    if (calloutBtn) {
      calloutBtn.addEventListener("click", () => {
        openModal(state.isAdmin ? "moderationModal" : "loginModal");
      });
    }
    papersGrid.appendChild(callout);
  }

  if (matches.length === 0) {
    if (isAdminQuery) {
      if (empty) empty.classList.add("hidden");
    } else {
      if (empty) {
        empty.classList.remove("hidden");
        el("emptyTitle").textContent = "No matching resources found";
        el("emptyText").textContent = `No papers matched "${query}". Try searching another subject or code.`;
      }
    }
  } else {
    if (empty) empty.classList.add("hidden");
    const fragment = document.createDocumentFragment();
    matches.forEach((p) => {
      fragment.appendChild(createPaperRow(p));
    });
    papersGrid.appendChild(fragment);
    bindPaperEvents(papersGrid);
  }
}

// ---------------------------------------------------------------------
// Build Filter UI for Modals (Upload & Edit Dropdowns)
// ---------------------------------------------------------------------
function buildFilterUI() {
  const uploadBranchSelect = el("uploadBranch");
  const editBranchSelect = el("editBranch");
  const uploadSemSelect = el("uploadSemester");
  const editSemSelect = el("editSemester");
  const uploadTypeSelect = el("uploadType");
  const editTypeSelect = el("editType");

  if (uploadBranchSelect && uploadBranchSelect.children.length === 0) {
    DEPARTMENTS.forEach((dept) => {
      const g1 = document.createElement("optgroup");
      g1.label = dept.name;
      const g2 = document.createElement("optgroup");
      g2.label = dept.name;
      dept.branches.forEach((b) => {
        g1.appendChild(new Option(`${b.code} — ${b.name}`, b.code));
        g2.appendChild(new Option(`${b.code} — ${b.name}`, b.code));
      });
      uploadBranchSelect.appendChild(g1);
      if (editBranchSelect) editBranchSelect.appendChild(g2);
    });
  }

  if (uploadSemSelect && uploadSemSelect.children.length === 0) {
    state.semesters.forEach((s) => {
      if (uploadSemSelect) uploadSemSelect.add(new Option(`Semester ${s}`, s));
      if (editSemSelect) editSemSelect.add(new Option(`Semester ${s}`, s));
    });
  }

  if (uploadTypeSelect && uploadTypeSelect.children.length === 0) {
    Object.entries(state.types).forEach(([id, label]) => {
      if (uploadTypeSelect) uploadTypeSelect.add(new Option(label, id));
      if (editTypeSelect) editTypeSelect.add(new Option(label, id));
    });
  }
}

// ---------------------------------------------------------------------
// Admin Session & Moderation
// ---------------------------------------------------------------------
async function checkSession() {
  try {
    const data = await api("/api/session");
    state.isAdmin = Boolean(data.logged_in || data.loggedIn);
    if (data.email) state.adminEmail = data.email;
    updateAdminUI();
  } catch (e) {
    state.isAdmin = false;
  }
}

function syncUploadModalMode() {
  const banner = el("adminDirectPublishBanner");
  const contribWrap = el("contributorFieldsWrap");
  const contribInput = el("uploadContributorName");
  const contactInput = el("uploadContributorContact");
  const titleEl = el("uploadModalTitle");
  const subtitleEl = el("uploadModalSubtitle");
  const submitBtn = el("uploadSubmitBtn");

  if (state.isAdmin) {
    if (banner) banner.classList.remove("hidden");
    if (contribWrap) contribWrap.classList.add("hidden");
    if (contribInput) {
      contribInput.required = false;
      contribInput.value = "";
    }
    if (contactInput) contactInput.value = "";
    if (titleEl) titleEl.textContent = "Direct Publish (Admin)";
    if (subtitleEl) subtitleEl.textContent = "Publishes live immediately and stays out of Hall of Fame.";
    if (submitBtn) submitBtn.textContent = "Publish Live as Admin";
  } else {
    if (banner) banner.classList.add("hidden");
    if (contribWrap) contribWrap.classList.remove("hidden");
    if (contribInput) contribInput.required = true;
    if (titleEl) titleEl.textContent = "Contribute Resource";
    if (subtitleEl) subtitleEl.textContent = "Share question papers, notes, or lab manuals with your campus batch";
    if (submitBtn) submitBtn.textContent = "Publish to Vault 🚀";
  }
}

function updateAdminUI() {
  if (el("adminPill")) el("adminPill").classList.toggle("hidden", !state.isAdmin);
  if (el("adminBtn")) {
    el("adminBtn").classList.toggle("hidden", state.isAdmin || !state.adminDiscovered);
  }
  const email = state.adminEmail || "Administrator";
  if (el("adminDisplayEmail")) el("adminDisplayEmail").textContent = email;
  if (el("adminAvatarInitials")) el("adminAvatarInitials").textContent = getInitials(email);
  if (el("accountAdminEmail")) el("accountAdminEmail").textContent = email;
  syncUploadModalMode();
  updatePendingBadge();
  renderFolderDirectory();
}

async function reloadData() {
  await fetchAllPapers();
  if (state.isAdmin && el("moderationModal") && !el("moderationModal").classList.contains("hidden")) {
    renderAdminLibrary();
    updateAdminKPIs();
  }
}

async function deletePaper(id) {
  if (!confirm("Are you sure you want to permanently delete this resource?")) return;
  try {
    await api(`/api/papers/${id}`, { method: "DELETE" });
    showToast("Resource removed successfully.", "success");
    await reloadData();
    await fetchAdminOverview();
  } catch (err) {
    showToast("Delete failed: " + err.message, "error");
  }
}

function openEditModal(id) {
  const paper =
    state.allPapers.find((p) => String(p.id) === String(id)) ||
    state.pendingPapers.find((p) => String(p.id) === String(id));
  if (!paper) return;
  el("editPaperId").value = paper.id;
  el("editTitle").value = paper.title;
  const branchSelect = el("editBranch");
  if (branchSelect) {
    const rawBranch = (paper.branch || "CSE").trim();
    const hasExact = Array.from(branchSelect.options).some((opt) => opt.value === rawBranch);
    if (hasExact) {
      branchSelect.value = rawBranch;
    } else {
      const matchedOpt = Array.from(branchSelect.options).find((opt) =>
        opt.value.toLowerCase() === rawBranch.toLowerCase() ||
        matchesBranch(rawBranch, { id: opt.value.toLowerCase(), code: opt.value, name: opt.text })
      );
      branchSelect.value = matchedOpt ? matchedOpt.value : branchSelect.options[0]?.value || "";
    }
  }
  el("editSemester").value = paper.semester;
  el("editType").value = paper.type;
  el("editSubject").value = paper.subject;
  el("editCode").value = paper.code || "";
  el("editContributorName").value = paper.contributor_name || "";
  el("editError").classList.add("hidden");
  openModal("editModal");
}

// ---------------------------------------------------------------------
// In-Portal Document & Image Inspector Engine (Admin Moderation)
// ---------------------------------------------------------------------
let previewImageZoom = 1;
let previewImageRotate = 0;

function applyImageTransform() {
  const img = el("previewImageEl");
  const lvl = el("previewZoomLevel");
  if (img) {
    img.style.transform = `scale(${previewImageZoom}) rotate(${previewImageRotate}deg)`;
  }
  if (lvl) {
    lvl.textContent = `${Math.round(previewImageZoom * 100)}%`;
  }
}

function resetImageInspectorState() {
  previewImageZoom = 1;
  previewImageRotate = 0;
  applyImageTransform();
}

window.openAdminDocPreview = function(paperId, customDoc = null) {
  let doc = customDoc;
  if (!doc && paperId) {
    doc =
      state.pendingPapers.find((p) => String(p.id) === String(paperId)) ||
      state.allPapers.find((p) => String(p.id) === String(paperId));
  }
  if (!doc) {
    showToast("Document details not found.", "error");
    return;
  }

  const filename = doc.filename || doc.attachment || "";
  const previewUrl = /^https?:\/\//i.test(filename) ? filename : `/uploads/${encodeURIComponent(filename)}`;

  const ext = (doc.original_name || filename).split(".").pop().toLowerCase().split("?")[0];
  const isImage = ["png", "jpg", "jpeg", "webp", "gif", "bmp"].includes(ext);
  const isPdf = ext === "pdf";

  // Populate Header
  const titleEl = el("previewDocTitle");
  if (titleEl) titleEl.textContent = doc.title || doc.subject || "Academic Document";

  const subEl = el("previewDocSubject");
  if (subEl) {
    const codeStr = doc.code ? ` (${doc.code})` : "";
    subEl.textContent = (doc.subject || "Resource Review") + codeStr;
  }

  const contribEl = el("previewDocContributor");
  if (contribEl) {
    contribEl.textContent = doc.contributor_name || doc.name || "Anonymous Contributor";
  }

  const branchEl = el("previewBranchBadge");
  if (branchEl) {
    branchEl.textContent = doc.branch || "CSE";
    branchEl.style.display = doc.branch ? "inline-flex" : "none";
  }

  const semEl = el("previewSemBadge");
  if (semEl) {
    semEl.textContent = doc.semester ? `Semester ${doc.semester}` : "";
    semEl.style.display = doc.semester ? "inline-flex" : "none";
  }

  const typeEl = el("previewTypeBadge");
  if (typeEl) {
    const typeLabel = (TYPE_SHORT && TYPE_SHORT[doc.type]) ? TYPE_SHORT[doc.type] : (doc.type || "RESOURCE").toUpperCase();
    typeEl.textContent = typeLabel;
  }

  const fmtBadge = el("previewFormatBadge");
  if (fmtBadge) {
    fmtBadge.className = "preview-format-chip";
    if (isPdf) {
      fmtBadge.classList.add("chip-pdf");
      fmtBadge.textContent = "📄 PDF Document";
    } else if (isImage) {
      fmtBadge.classList.add("chip-image");
      fmtBadge.textContent = "🖼️ High-Res Image";
    } else {
      fmtBadge.classList.add("chip-doc");
      fmtBadge.textContent = `📑 ${ext.toUpperCase() || "File"}`;
    }
  }

  // External tab link
  const extLink = el("previewExtLink");
  if (extLink) extLink.href = previewUrl;

  // Viewports Management
  const pdfContainer = el("previewPdfContainer");
  const imgContainer = el("previewImageContainer");
  const fallbackContainer = el("previewFallbackContainer");
  const imgControls = el("previewImageControls");

  if (pdfContainer) pdfContainer.classList.add("hidden");
  if (imgContainer) imgContainer.classList.add("hidden");
  if (fallbackContainer) fallbackContainer.classList.add("hidden");
  if (imgControls) imgControls.style.display = "none";

  if (isPdf) {
    if (pdfContainer) pdfContainer.classList.remove("hidden");
    const frame = el("previewPdfFrame");
    if (frame) frame.src = previewUrl;
  } else if (isImage) {
    if (imgContainer) imgContainer.classList.remove("hidden");
    if (imgControls) imgControls.style.display = "inline-flex";
    const imgEl = el("previewImageEl");
    if (imgEl) imgEl.src = previewUrl;
    resetImageInspectorState();
  } else {
    if (fallbackContainer) fallbackContainer.classList.remove("hidden");
    const dBtn = el("previewDownloadBtn");
    if (dBtn) dBtn.href = previewUrl;
  }

  // Bottom Decision Toolbar (Approve / Reject)
  const decisionToolbar = el("previewDecisionToolbar");
  if (decisionToolbar) {
    if (doc.id && state.pendingPapers.some((p) => String(p.id) === String(doc.id))) {
      decisionToolbar.style.display = "flex";
      const appBtn = el("previewApproveBtn");
      const rejBtn = el("previewRejectBtn");
      if (appBtn) {
        appBtn.onclick = async () => {
          closeModal("adminDocPreviewModal");
          await approvePaper(doc.id);
        };
      }
      if (rejBtn) {
        rejBtn.onclick = async () => {
          closeModal("adminDocPreviewModal");
          await rejectPaper(doc.id);
        };
      }
    } else {
      decisionToolbar.style.display = "none";
    }
  }

  openModal("adminDocPreviewModal");
};

async function openModerationPanel() {
  openModal("moderationModal");
  switchAdminTab("dashboard");
  await Promise.all([fetchPendingSubmissions(), fetchAdminOverview(), fetchAdminRequests()]);
  renderAdminDashboard();
}

function updateAdminKPIs() {
  const stats = state.adminOverview || {};
  const approvedCount = typeof stats.approved_count === "number" ? stats.approved_count : state.allPapers.length;
  const pendingCount = Array.isArray(state.pendingPapers) ? state.pendingPapers.length : (stats.pending_count || 0);
  const requestsCount = Array.isArray(state.feedbackRequests) ? state.feedbackRequests.length : (stats.requests_count || 0);
  const totalDownloads = typeof stats.total_downloads === "number"
    ? stats.total_downloads
    : state.allPapers.reduce((acc, p) => acc + (p.downloads || 0), 0);
  const adminUploads = typeof stats.admin_uploads_count === "number"
    ? stats.admin_uploads_count
    : state.allPapers.filter((p) => Number(p.uploaded_by_admin || 0) === 1).length;
  const studentUploads = typeof stats.student_uploads_count === "number"
    ? stats.student_uploads_count
    : Math.max(0, approvedCount - adminUploads);
  const uniqueSubjects = typeof stats.unique_subjects === "number"
    ? stats.unique_subjects
    : new Set(state.allPapers.map((p) => (p.subject || "").trim().toLowerCase()).filter(Boolean)).size;
  const activeBranches = typeof stats.active_branches === "number"
    ? stats.active_branches
    : new Set(state.allPapers.map((p) => (p.branch || "").trim().toUpperCase()).filter(Boolean)).size;
  const cloudCount = typeof stats.cloudinary_count === "number"
    ? stats.cloudinary_count
    : state.allPapers.filter((p) => /^https?:\/\//i.test(p.filename || "")).length;
  const localCount = typeof stats.local_count === "number"
    ? stats.local_count
    : Math.max(0, state.allPapers.length - cloudCount);
  const dmcaCount = typeof stats.dmca_count === "number"
    ? stats.dmca_count
    : state.feedbackRequests.filter((r) => r.category === "dmca_takedown").length;
  const avgDownloads = approvedCount > 0 ? (totalDownloads / approvedCount).toFixed(1) : "0";

  if (el("kpiPendingValue")) el("kpiPendingValue").textContent = pendingCount;
  if (el("kpiApprovedValue")) el("kpiApprovedValue").textContent = approvedCount;
  if (el("kpiSubjectsSub")) el("kpiSubjectsSub").textContent = `${uniqueSubjects} subjects indexed`;
  if (el("kpiDownloadsValue")) el("kpiDownloadsValue").textContent = totalDownloads.toLocaleString("en-IN");
  if (el("kpiAvgDownloadsSub")) el("kpiAvgDownloadsSub").textContent = `${avgDownloads} avg / resource`;
  if (el("kpiSourceSplitValue")) el("kpiSourceSplitValue").textContent = `${adminUploads} / ${studentUploads}`;
  if (el("kpiRequestsValue")) el("kpiRequestsValue").textContent = requestsCount;
  if (el("kpiDmcaSub")) el("kpiDmcaSub").textContent = dmcaCount > 0 ? `${dmcaCount} DMCA urgent` : "0 DMCA urgent";
  if (el("kpiBranchesValue")) el("kpiBranchesValue").textContent = activeBranches;
  if (el("kpiStorageSplitSub")) el("kpiStorageSplitSub").textContent = `${cloudCount} cloud · ${localCount} local`;
  if (el("adminLibraryCount")) el("adminLibraryCount").textContent = state.allPapers.length;
  if (el("adminPendingCount")) {
    el("adminPendingCount").textContent = pendingCount;
    el("adminPendingCount").classList.toggle("has-count", pendingCount > 0);
  }
  if (el("adminRequestsCount")) {
    el("adminRequestsCount").textContent = requestsCount;
    el("adminRequestsCount").classList.toggle("has-count", requestsCount > 0);
  }

  // Update Quick Strip Status Summary
  const summaryEl = el("dashStatusSummary");
  if (summaryEl) {
    const pills = [];
    if (dmcaCount > 0) {
      pills.push(`<span class="dash-summary-pill is-danger"><span class="dash-dot-danger"></span> ${dmcaCount} DMCA notice${dmcaCount === 1 ? "" : "s"} need attention</span>`);
    }
    if (pendingCount > 0) {
      pills.push(`<span class="dash-summary-pill is-warn"><span class="dash-dot-warn"></span> ${pendingCount} submission${pendingCount === 1 ? "" : "s"} pending review</span>`);
    }
    if (dmcaCount === 0 && pendingCount === 0) {
      pills.push(`<span class="dash-summary-pill is-ok"><span class="dash-ok-dot"></span> All clear &mdash; queue empty &amp; zero DMCA alerts</span>`);
    }
    summaryEl.innerHTML = pills.join("");
  }
}

async function fetchAdminOverview() {
  try {
    const data = await api("/api/admin/overview");
    state.adminOverview = data.stats || null;
    state.trafficStats = data.traffic || null;
    state.typeBreakdown = Array.isArray(data.type_breakdown) ? data.type_breakdown : [];
    state.semesterBreakdown = Array.isArray(data.semester_breakdown) ? data.semester_breakdown : [];
    state.recentUploads = Array.isArray(data.recent_uploads) ? data.recent_uploads : [];
    state.recentRequests = Array.isArray(data.recent_requests) ? data.recent_requests : [];
    state.systemHealth = data.system_health || null;
    state.recentAttempts = data.recent_attempts || [];
    updateAdminKPIs();
    renderAdminAuditLog();
    renderAdminDashboard();
  } catch (err) {
    console.warn("Admin overview notice:", err);
    updateAdminKPIs();
  }
}

function renderAdminTraffic() {
  const t = state.trafficStats || {};
  const metric = state.trafficMetric === "views" ? "views" : "visitors";
  if (el("trafficActiveNow")) el("trafficActiveNow").textContent = (t.active_now || 0).toLocaleString("en-IN");
  if (el("trafficTodayVisitors")) el("trafficTodayVisitors").textContent = (t.today_visitors || 0).toLocaleString("en-IN");
  if (el("trafficTodayViews")) el("trafficTodayViews").textContent = (t.today_views || 0).toLocaleString("en-IN");
  if (el("trafficTotalVisitors")) el("trafficTotalVisitors").textContent = (t.total_visitors || 0).toLocaleString("en-IN");
  if (el("trafficTotalViews")) el("trafficTotalViews").textContent = (t.total_views || 0).toLocaleString("en-IN");
  if (el("trafficMetaSummary")) {
    const avg = typeof t.avg_views_per_visitor === "number" ? t.avg_views_per_visitor.toFixed(1) : "0.0";
    el("trafficMetaSummary").textContent = `${avg} avg views/visitor`;
  }
  if (el("trafficPeakSub")) {
    el("trafficPeakSub").textContent = t.peak_day && t.peak_visitors > 0
      ? `Peak: ${t.peak_day.slice(5)} (${t.peak_visitors})`
      : "Peak: —";
  }

  document.querySelectorAll("[data-traffic-metric]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.trafficMetric === metric);
  });

  const viewsToggle = el("glassToggleViews");
  if (viewsToggle) viewsToggle.checked = metric === "views";

  const chartEl = el("trafficSevenDayChart");
  if (!chartEl) return;
  const series = Array.isArray(t.daily_series) ? t.daily_series : [];
  if (series.length === 0) {
    chartEl.innerHTML = `<div class="admin-audit-empty">Traffic data will appear as visitors browse.</div>`;
    return;
  }
  const maxVal = Math.max(...series.map((d) => Number(d[metric] || 0)), 1);
  const hasAny = series.some((d) => Number(d[metric] || 0) > 0);
  chartEl.innerHTML = series.map((d) => {
    const val = Number(d[metric] || 0);
    const pct = val > 0 ? Math.max(10, Math.round((val / maxVal) * 100)) : 4;
    const isPeak = hasAny && val === maxVal;
    const label = d.day ? d.day.slice(5) : "";
    return `
      <div class="traffic-bar-col${isPeak ? " is-peak" : ""}" title="${escapeHtml(d.day)}: ${d.visitors || 0} visitors, ${d.views || 0} views">
        <span class="traffic-bar-val">${val}</span>
        <div class="traffic-bar-track">
          <div class="traffic-bar-fill${val > 0 ? " has-hits" : ""}" style="height:${pct}%"></div>
        </div>
        <span class="traffic-bar-day">${escapeHtml(label)}</span>
      </div>
    `;
  }).join("");
}

function formatShortTime(iso) {
  if (!iso) return "Recent";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Recent";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
}

function renderGlassBranchRings() {
  const wrap = el("glassBranchRings");
  if (!wrap) return;

  const counts = new Map();
  state.allPapers.forEach((p) => {
    const key = (p.branch || "CSE").trim().toUpperCase();
    counts.set(key, (counts.get(key) || 0) + 1);
  });
  const total = state.allPapers.length || 1;
  const topBranches = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  const ringCardsHtml = topBranches.map(([branch, cnt]) => {
    const pct = Math.min(100, Math.max(1, Math.round((cnt / total) * 100)));
    const dashOffset = circumference - (pct / 100) * circumference;
    const shortLabel = branch.length > 14 ? branch.slice(0, 14) + "…" : branch;
    return `
      <div class="glass-ring-card" data-ring-branch="${escapeHtml(branch)}">
        <div class="glass-ring-top">
          <span class="glass-ring-tag">${escapeHtml(branch.split(" ")[0])}</span>
          <span class="glass-ring-count">${cnt} files</span>
        </div>
        <div class="glass-ring-svg-wrap">
          <svg class="glass-ring-svg" width="84" height="84" viewBox="0 0 84 84">
            <circle class="glass-ring-track" cx="42" cy="42" r="${radius}" />
            <circle class="glass-ring-arc" cx="42" cy="42" r="${radius}"
              style="stroke-dasharray:${circumference.toFixed(2)}; stroke-dashoffset:${dashOffset.toFixed(2)};" />
          </svg>
          <span class="glass-ring-pct">${pct}%</span>
        </div>
        <div class="glass-ring-title">${escapeHtml(shortLabel)}</div>
        <div class="glass-ring-sub">${cnt} of ${total} papers</div>
      </div>
    `;
  }).join("");

  const addCardHtml = `
    <button type="button" class="glass-ring-card glass-ring-add-card" id="glassRingPublishBtn" title="Direct Publish new resource">
      <span class="glass-ring-plus">+</span>
      <span class="glass-ring-add-label">Publish New</span>
      <span class="glass-ring-sub">Direct Admin Upload</span>
    </button>
  `;

  wrap.innerHTML = ringCardsHtml + addCardHtml;

  wrap.querySelectorAll("[data-ring-branch]").forEach((card) => {
    card.addEventListener("click", () => {
      const b = card.dataset.ringBranch || "";
      state.libraryFilterQ = b;
      state.libraryVisibleLimit = 100;
      if (el("adminLibrarySearch")) el("adminLibrarySearch").value = b;
      switchAdminTab("library");
    });
  });

  const pubBtn = el("glassRingPublishBtn");
  if (pubBtn) {
    pubBtn.addEventListener("click", () => {
      closeModal("moderationModal");
      window.openUploadModal();
    });
  }
}

function renderAdminDashboard() {
  renderAdminTraffic();
  renderGlassBranchRings();

  // Hero Vault Progress Bar (active branches coverage ratio)
  const progBar = el("glassVaultProgressBar");
  if (progBar) {
    const activeCount = state.adminOverview
      ? (state.adminOverview.active_branches || 0)
      : new Set(state.allPapers.map((p) => (p.branch || "").toUpperCase()).filter(Boolean)).size;
    const totalPrograms = Math.max(DEPARTMENTS.reduce((sum, d) => sum + d.branches.length, 0), 1);
    const pct = state.allPapers.length === 0 ? 0 : Math.min(100, Math.max(8, Math.round((activeCount / totalPrograms) * 100)));
    progBar.style.width = `${pct}%`;
  }

  // 1. Resource Category Breakdown
  const catEl = el("dashCategoryBreakdown");
  if (catEl) {
    let cats = state.typeBreakdown;
    if (!cats || cats.length === 0) {
      const m = new Map();
      state.allPapers.forEach((p) => {
        const k = (p.type || "pyq").toLowerCase();
        m.set(k, (m.get(k) || 0) + 1);
      });
      cats = Array.from(m.entries())
        .map(([k, cnt]) => ({ type: k, label: TYPE_SHORT[k] || k.toUpperCase(), count: cnt }))
        .sort((a, b) => b.count - a.count);
    }
    const maxCat = cats.length > 0 ? cats[0].count : 1;
    const totalAll = state.allPapers.length || cats.reduce((s, c) => s + c.count, 0) || 1;
    if (cats.length === 0) {
      catEl.innerHTML = `<div class="admin-audit-empty">No resources published yet.</div>`;
    } else {
      catEl.innerHTML = cats.map((c) => {
        const pct = Math.max(6, Math.round((c.count / maxCat) * 100));
        const share = Math.round((c.count / totalAll) * 100);
        const label = TYPE_SHORT[c.type] || c.label || c.type.toUpperCase();
        return `
          <div class="dash-bar-row">
            <div class="dash-bar-label">
              <span>${escapeHtml(label)}</span>
              <strong>${c.count} <span class="dash-bar-share">&middot; ${share}%</span></strong>
            </div>
            <div class="dash-bar-track"><div class="dash-bar-fill dash-bar-indigo" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");
    }
  }

  // 2. Semester Coverage Chart (Sem 1-10)
  const semEl = el("dashSemesterChart");
  if (semEl) {
    let sems = state.semesterBreakdown;
    if (!sems || sems.length === 0) {
      const sm = new Map();
      state.allPapers.forEach((p) => {
        const n = Number(p.semester || 0);
        if (n >= 1 && n <= 10) sm.set(n, (sm.get(n) || 0) + 1);
      });
      sems = Array.from({ length: 10 }, (_, i) => ({ semester: i + 1, count: sm.get(i + 1) || 0 }));
    }
    const maxSem = Math.max(...sems.map((x) => x.count), 1);
    const showGaps = Boolean(state.highlightSemGaps);
    semEl.innerHTML = sems.map((s) => {
      const pct = s.count > 0 ? Math.max(10, Math.round((s.count / maxSem) * 100)) : 3;
      const gapCls = (s.count === 0 && showGaps) ? " is-empty is-gap-alert" : (s.count === 0 ? " is-empty" : "");
      return `
        <div class="sem-bar-col${gapCls}" title="Semester ${s.semester}: ${s.count} resources">
          <span class="sem-bar-val">${s.count}</span>
          <div class="sem-bar-track">
            <div class="sem-bar-fill${s.count > 0 ? " has-items" : ""}" style="height:${pct}%"></div>
          </div>
          <span class="sem-bar-lbl">S${s.semester}</span>
        </div>
      `;
    }).join("");
  }

  // 3. Archive Coverage by Branch (ALL branches with papers)
  const branchEl = el("dashBranchBreakdown");
  if (branchEl) {
    const counts = new Map();
    state.allPapers.forEach((p) => {
      const key = (p.branch || "CSE").trim().toUpperCase();
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    const sorted = Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
    const maxCount = sorted.length > 0 ? sorted[0][1] : 1;
    const totalPapersCount = state.allPapers.length || 1;
    if (sorted.length === 0) {
      branchEl.innerHTML = `<div class="admin-audit-empty">No branch data available yet.</div>`;
    } else {
      branchEl.innerHTML = sorted.map(([branch, cnt]) => {
        const pct = Math.max(6, Math.round((cnt / maxCount) * 100));
        const share = Math.round((cnt / totalPapersCount) * 100);
        return `
          <div class="dash-bar-row">
            <div class="dash-bar-label">
              <span>${escapeHtml(branch)}</span>
              <strong>${cnt} <span class="dash-bar-share">&middot; ${share}%</span></strong>
            </div>
            <div class="dash-bar-track"><div class="dash-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      }).join("");
    }
  }

  // 4. Pending Queue Snapshot (up to 5)
  const snapEl = el("dashPendingSnapshot");
  if (snapEl) {
    if (state.pendingPapers.length === 0) {
      snapEl.innerHTML = `
        <div class="dash-empty-ok">
          <span class="dash-ok-dot"></span>
          <span>Queue is clear — no pending student submissions waiting.</span>
        </div>
      `;
    } else {
      snapEl.innerHTML = state.pendingPapers.slice(0, 5).map((p) => {
        const typeLabel = TYPE_SHORT[p.type] || (p.type || "PYQ").toUpperCase();
        return `
          <div class="dash-item-row">
            <div class="dash-item-main">
              <div class="dash-item-title">${escapeHtml(p.title)}</div>
              <div class="dash-item-meta">${escapeHtml(p.branch || "CSE")} &bull; Sem ${p.semester} &bull; ${escapeHtml(typeLabel)} &bull; By ${escapeHtml(p.contributor_name || "Student")}</div>
            </div>
            <div class="dash-item-actions">
              <button type="button" class="btn-pending-inspect" data-dash-inspect="${p.id}">Inspect</button>
              <button type="button" class="btn-pending-approve" data-dash-approve="${p.id}">Approve</button>
            </div>
          </div>
        `;
      }).join("");
      snapEl.querySelectorAll("[data-dash-inspect]").forEach((btn) => {
        btn.addEventListener("click", () => openAdminDocPreview(btn.dataset.dashInspect));
      });
      snapEl.querySelectorAll("[data-dash-approve]").forEach((btn) => {
        btn.addEventListener("click", () => approvePaper(btn.dataset.dashApprove));
      });
    }
  }

  // 5. Latest Uploads Activity (Admin & Student)
  const recentUpEl = el("dashRecentUploads");
  if (recentUpEl) {
    const recList = state.recentUploads.length > 0 ? state.recentUploads : state.allPapers.slice(0, 6);
    if (recList.length === 0) {
      recentUpEl.innerHTML = `<div class="admin-audit-empty">No uploads recorded yet.</div>`;
    } else {
      recentUpEl.innerHTML = recList.slice(0, 6).map((p) => {
        const isAdm = Number(p.uploaded_by_admin || 0) === 1 || (p.contributor_name || "").trim().toLowerCase() === "admin";
        const srcBadge = isAdm
          ? `<span class="dash-src-badge is-admin">Admin</span>`
          : `<span class="dash-src-badge is-student">Student</span>`;
        const typeLabel = TYPE_SHORT[p.type] || (p.type || "PYQ").toUpperCase();
        return `
          <div class="dash-item-row">
            <div class="dash-item-main">
              <div class="dash-item-title">${srcBadge} ${escapeHtml(p.title)}</div>
              <div class="dash-item-meta">${escapeHtml(p.branch || "CSE")} &bull; Sem ${p.semester} &bull; ${escapeHtml(typeLabel)} &bull; ${escapeHtml(formatShortTime(p.uploaded_at))}</div>
            </div>
            <div class="dash-item-actions">
              <span class="admin-dl-chip">${p.downloads || 0} DL</span>
              <button type="button" class="btn-pending-edit" data-rec-edit="${p.id}">Edit</button>
            </div>
          </div>
        `;
      }).join("");
      recentUpEl.querySelectorAll("[data-rec-edit]").forEach((btn) => {
        btn.addEventListener("click", () => openEditModal(btn.dataset.recEdit));
      });
    }
  }

  // 6. Requests & DMCA Inbox Preview
  const reqEl = el("dashRecentRequests");
  if (reqEl) {
    const reqList = state.recentRequests.length > 0 ? state.recentRequests : state.feedbackRequests.slice(0, 5);
    if (reqList.length === 0) {
      reqEl.innerHTML = `
        <div class="dash-empty-ok">
          <span class="dash-ok-dot"></span>
          <span>No open requests or DMCA notices.</span>
        </div>
      `;
    } else {
      reqEl.innerHTML = reqList.slice(0, 5).map((r) => {
        const isDmca = r.category === "dmca_takedown";
        const badgeLabel = isDmca ? "DMCA" : (r.category || "REQUEST").replace(/_/g, " ").toUpperCase();
        return `
          <div class="dash-item-row">
            <div class="dash-item-main">
              <div class="dash-item-title">
                <span class="dash-src-badge ${isDmca ? "is-dmca" : "is-req"}">${escapeHtml(badgeLabel)}</span>
                ${escapeHtml(r.subject || "Resource Inquiry")}
              </div>
              <div class="dash-item-meta">From ${escapeHtml(r.name || "Anonymous")}${r.branch ? ` &bull; ${escapeHtml(r.branch)}` : ""} &bull; ${escapeHtml(formatShortTime(r.created_at))}</div>
            </div>
            <div class="dash-item-actions">
              <button type="button" class="btn-dash-link" data-dash-open-req="1">Review</button>
            </div>
          </div>
        `;
      }).join("");
      reqEl.querySelectorAll("[data-dash-open-req]").forEach((btn) => {
        btn.addEventListener("click", () => switchAdminTab("requests"));
      });
    }
  }

  // 7. Top Downloaded Resources
  const topEl = el("dashTopDownloads");
  if (topEl) {
    const topPapers = [...state.allPapers]
      .sort((a, b) => (b.downloads || 0) - (a.downloads || 0))
      .slice(0, 5);
    if (topPapers.length === 0) {
      topEl.innerHTML = `<div class="admin-audit-empty">No published resources yet.</div>`;
    } else {
      topEl.innerHTML = topPapers.map((p, idx) => `
        <div class="dash-item-row">
          <div class="dash-item-main">
            <div class="dash-item-title"><span class="dash-rank-num">#${idx + 1}</span> ${escapeHtml(p.title)}</div>
            <div class="dash-item-meta">${escapeHtml(p.subject)} &bull; ${escapeHtml(p.branch || "CSE")} Sem ${p.semester}</div>
          </div>
          <span class="admin-dl-chip">${p.downloads || 0} DL</span>
        </div>
      `).join("");
    }
  }

  // 8. Recent Security & Login Audit Preview
  const auditEl = el("dashRecentAudit");
  if (auditEl) {
    const attempts = (state.recentAttempts || []).slice(0, 6);
    if (attempts.length === 0) {
      auditEl.innerHTML = `<div class="admin-audit-empty">No recent sign-in activity recorded.</div>`;
    } else {
      auditEl.innerHTML = attempts.map((a) => {
        const ok = Boolean(a.success);
        return `
          <div class="admin-audit-row">
            <div class="audit-row-left">
              <span class="audit-status-pill ${ok ? "audit-ok" : "audit-fail"}">${ok ? "SUCCESS" : "BLOCKED"}</span>
              <span class="audit-ip-text">${escapeHtml(a.ip || "Unknown IP")}</span>
            </div>
            <span class="audit-time-text">${escapeHtml(formatShortTime(a.attempted_at))}</span>
          </div>
        `;
      }).join("");
    }
  }

  // 9. Top Contributors (Hall of Fame Manager — remove individually) & System Health
  const contribEl = el("dashTopContributors");
  if (contribEl) {
    const map = new Map();
    state.allPapers.forEach((p) => {
      if (!isHallOfFameEligible(p)) return;
      const rawName = (p.contributor_name || "").trim();
      const key = rawName.toLowerCase();
      if (!map.has(key)) map.set(key, { name: rawName, count: 0 });
      map.get(key).count += 1;
    });
    const topContribs = Array.from(map.values()).sort((a, b) => b.count - a.count);
    contribEl.innerHTML = topContribs.length === 0
      ? `<span class="dash-contrib-empty">Hall of Fame is empty — only student uploads appear here.</span>`
      : topContribs.map((item, idx) => `
          <div class="dash-contrib-chip">
            <span class="dash-contrib-rank">${idx < 3 ? ["🥇", "🥈", "🥉"][idx] : `#${idx + 1}`}</span>
            <span class="dash-contrib-name">${escapeHtml(item.name)}</span>
            <span class="dash-contrib-cnt">${item.count}</span>
            <button type="button" class="btn-hof-remove" data-hof-remove="${escapeHtml(item.name)}" title="Remove ${escapeHtml(item.name)} from Hall of Fame" aria-label="Remove ${escapeHtml(item.name)} from Hall of Fame">&times;</button>
          </div>
        `).join("");

    contribEl.querySelectorAll("[data-hof-remove]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const name = btn.dataset.hofRemove || "";
        if (!name) return;
        if (!confirm(`Remove "${name}" from Hall of Fame? Their papers will stay live.`)) return;
        btn.disabled = true;
        try {
          const res = await api("/api/admin/hall-of-fame/remove", {
            method: "POST",
            body: JSON.stringify({ contributor_name: name }),
          });
          showToast(res.message || `Removed "${name}" from Hall of Fame.`, "success");
          await Promise.all([fetchAllPapers(), fetchAdminOverview()]);
        } catch (err) {
          showToast("Remove failed: " + err.message, "error");
          btn.disabled = false;
        }
      });
    });
  }

  const healthEl = el("dashSystemHealth");
  if (healthEl && state.systemHealth) {
    const totalAdmins = state.adminOverview ? (state.adminOverview.total_admins || 1) : 1;
    healthEl.innerHTML = `
      <div class="health-pill"><span class="health-dot"></span> DB: <strong>${escapeHtml(state.systemHealth.database)}</strong></div>
      <div class="health-pill"><span class="health-dot"></span> Storage: <strong>${escapeHtml(state.systemHealth.storage)}</strong></div>
      <div class="health-pill"><span class="health-dot"></span> Auth: <strong>${escapeHtml(state.systemHealth.auth)}</strong></div>
      <div class="health-pill"><span class="health-dot"></span> Admins: <strong>${totalAdmins}</strong></div>
      <div class="health-pill"><span class="health-dot"></span> Cache TTL: <strong>${escapeHtml(state.systemHealth.cache_ttl || "45s")}</strong></div>
      <div class="health-pill"><span class="health-dot"></span> Status: <strong>Online</strong></div>
    `;
  }
}

async function fetchPendingSubmissions() {
  const listEl = el("adminPendingList");
  if (!listEl) return;
  listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px;">Loading pending queue…</p>`;

  try {
    const data = await api("/api/admin/pending");
    state.pendingPapers = data.papers || [];
    state.pendingCount = state.pendingPapers.length;
    state.selectedPendingIds.clear();
    updatePendingBadge();
    updateAdminKPIs();
    renderPendingList();
  } catch (err) {
    listEl.innerHTML = `<p class="form-error">Failed to load pending queue: ${escapeHtml(err.message)}</p>`;
  }
}

function syncBulkSelectionUI() {
  const count = state.selectedPendingIds.size;
  const approveBtn = el("adminBulkApproveBtn");
  const rejectBtn = el("adminBulkRejectBtn");
  const countEl = el("adminSelectedCount");
  const selectAllEl = el("adminSelectAllPending");

  if (countEl) countEl.textContent = count;
  if (approveBtn) approveBtn.classList.toggle("hidden", count === 0);
  if (rejectBtn) rejectBtn.classList.toggle("hidden", count === 0);

  if (selectAllEl) {
    const visibleBoxes = document.querySelectorAll(".pending-select-cb");
    selectAllEl.checked = visibleBoxes.length > 0 && count === visibleBoxes.length;
  }
}

function renderPendingList() {
  const listEl = el("adminPendingList");
  const toolbar = el("adminPendingToolbar");
  if (!listEl) return;
  listEl.innerHTML = "";

  if (toolbar) toolbar.classList.toggle("hidden", state.pendingPapers.length === 0);

  if (state.pendingPapers.length === 0) {
    listEl.innerHTML = `
      <div class="admin-empty-state-card">
        <div class="admin-empty-icon-wrap">
          <div class="empty-icon-pulse"></div>
          <svg class="empty-svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h3 class="admin-empty-title">All Caught Up! 🎉</h3>
        <p class="admin-empty-subtitle">The moderation queue is completely clear. Any new student-contributed question papers, mid-term exams, or lecture notes will populate here automatically for your verification.</p>
        <div class="admin-empty-actions">
          <button type="button" class="btn-admin-action" onclick="fetchPendingSubmissions()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Refresh Queue
          </button>
          <button type="button" class="btn-admin-secondary" onclick="closeModal('moderationModal'); openModal('uploadModal');">
            + Publish Directly as Admin
          </button>
        </div>
        <div class="admin-live-badge">
          <span class="live-dot"></span> Real-time moderation active &bull; Auto-syncing
        </div>
      </div>
    `;
    return;
  }

  const q = state.pendingFilterQ.trim().toLowerCase();
  const filtered = q
    ? state.pendingPapers.filter((p) =>
        (p.title && p.title.toLowerCase().includes(q)) ||
        (p.subject && p.subject.toLowerCase().includes(q)) ||
        (p.code && p.code.toLowerCase().includes(q)) ||
        (p.branch && p.branch.toLowerCase().includes(q)) ||
        (p.contributor_name && p.contributor_name.toLowerCase().includes(q))
      )
    : state.pendingPapers;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="admin-audit-empty">No pending items matched "${escapeHtml(state.pendingFilterQ)}".</div>`;
    syncBulkSelectionUI();
    return;
  }

  filtered.forEach((p) => {
    const card = document.createElement("div");
    card.className = "pending-card-pro";
    const previewUrl = /^https?:\/\//i.test(p.filename) ? p.filename : `/uploads/${encodeURIComponent(p.filename)}`;
    const dateFormatted = p.uploaded_at ? new Date(p.uploaded_at).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
    }) : "Recent";
    const typeLabel = (TYPE_SHORT && TYPE_SHORT[p.type]) ? TYPE_SHORT[p.type] : (p.type || "RESOURCE").toUpperCase();

    const ext = (p.original_name || p.filename || "").split('.').pop().toLowerCase().split('?')[0];
    const isImage = ["png", "jpg", "jpeg", "webp", "gif", "bmp"].includes(ext);
    const isPdf = ext === "pdf";
    const isChecked = state.selectedPendingIds.has(String(p.id));

    card.innerHTML = `
      <div class="pending-card-header">
        <div class="pending-badge-group">
          <input type="checkbox" class="pending-select-cb" data-select-id="${p.id}" ${isChecked ? "checked" : ""} aria-label="Select ${escapeHtml(p.title)}" />
          <span class="pending-branch-badge">${escapeHtml(p.branch || "CSE")}</span>
          <span class="pending-type-badge">${escapeHtml(typeLabel)}</span>
          <span class="pending-sem-badge">Semester ${p.semester}</span>
        </div>
        <span class="pending-time-text">${dateFormatted}</span>
      </div>

      <div class="pending-body-section">
        <h4 class="pending-title-text">${escapeHtml(p.title)}</h4>
        <div class="pending-subject-line">
          <span class="pending-sub-name">${escapeHtml(p.subject)}</span>
          ${p.code ? `<span class="pending-sub-code">${escapeHtml(p.code)}</span>` : ""}
        </div>
      </div>

      ${isImage ? `
        <div class="pending-card-thumb" data-inspect-id="${p.id}" title="Click to inspect full image">
          <img src="${previewUrl}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <div class="thumb-inspect-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            Click to Inspect Image (${ext.toUpperCase()})
          </div>
        </div>
      ` : (isPdf ? `
        <div class="pending-card-pdf-strip" data-inspect-id="${p.id}" title="Click to open interactive PDF reader">
          <div class="pdf-strip-left">
            <span class="pdf-file-icon">📄</span>
            <div class="pdf-strip-text">
              <strong>${escapeHtml(p.original_name || p.filename || "Question Paper")}</strong>
              <span>PDF Document &bull; Click to inspect questions &amp; pages</span>
            </div>
          </div>
          <span class="pdf-inspect-btn-text">
            Inspect PDF &rarr;
          </span>
        </div>
      ` : "")}

      <div class="pending-contributor-row">
        <div class="contributor-mini-avatar">${getInitials(p.contributor_name || "ST")}</div>
        <div class="contributor-info-meta">
          <span class="contrib-label">Contributed by:</span>
          <strong class="contrib-name">${escapeHtml(p.contributor_name || "Anonymous Student")}</strong>
          ${p.contributor_contact ? `<span class="contrib-contact">(${escapeHtml(p.contributor_contact)})</span>` : ""}
        </div>
      </div>

      <div class="pending-actions-bar">
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
          <button type="button" class="btn-pending-inspect" data-inspect-id="${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            Inspect ${isImage ? "Image" : (isPdf ? "PDF" : "Content")}
          </button>
          <button type="button" class="btn-pending-edit" data-pending-edit="${p.id}" title="Edit metadata before publishing">
            Edit
          </button>
          <a href="${previewUrl}" target="_blank" rel="noopener noreferrer" class="btn-pending-ext" title="Open original file in new window">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          </a>
        </div>
        <div class="pending-btn-right">
          <button class="btn-pending-reject" data-reject="${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            Reject
          </button>
          <button class="btn-pending-approve" data-approve="${p.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
            Approve &amp; Publish
          </button>
        </div>
      </div>
    `;
    listEl.appendChild(card);
  });

  listEl.querySelectorAll(".pending-select-cb").forEach((cb) => {
    cb.addEventListener("change", () => {
      const id = String(cb.dataset.selectId);
      if (cb.checked) state.selectedPendingIds.add(id);
      else state.selectedPendingIds.delete(id);
      syncBulkSelectionUI();
    });
  });
  listEl.querySelectorAll("[data-inspect-id]").forEach((btn) => {
    btn.addEventListener("click", () => openAdminDocPreview(btn.dataset.inspectId));
  });
  listEl.querySelectorAll("[data-pending-edit]").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(btn.dataset.pendingEdit));
  });
  listEl.querySelectorAll("[data-approve]").forEach((btn) => {
    btn.addEventListener("click", () => approvePaper(btn.dataset.approve));
  });
  listEl.querySelectorAll("[data-reject]").forEach((btn) => {
    btn.addEventListener("click", () => rejectPaper(btn.dataset.reject));
  });

  syncBulkSelectionUI();
}

async function runBulkModeration(action) {
  const ids = Array.from(state.selectedPendingIds);
  if (ids.length === 0) return;
  if (action === "reject" && !confirm(`Permanently reject and delete ${ids.length} selected submission(s)?`)) {
    return;
  }
  try {
    await api("/api/admin/bulk-action", {
      method: "POST",
      body: JSON.stringify({ action, ids }),
    });
    showToast(
      action === "approve"
        ? `${ids.length} submission(s) approved and published!`
        : `${ids.length} submission(s) rejected.`,
      "success"
    );
    state.selectedPendingIds.clear();
    await Promise.all([fetchPendingSubmissions(), reloadData(), fetchAdminOverview()]);
  } catch (err) {
    showToast("Bulk action failed: " + err.message, "error");
  }
}

async function approvePaper(id) {
  try {
    await api(`/api/admin/approve/${id}`, { method: "POST" });
    showToast("Resource approved and published live!", "success");
    await Promise.all([fetchPendingSubmissions(), reloadData(), fetchAdminOverview()]);
  } catch (err) {
    showToast("Approval failed: " + err.message, "error");
  }
}

async function rejectPaper(id) {
  if (!confirm("Are you sure you want to reject this submission?")) return;
  try {
    await api(`/api/admin/reject/${id}`, { method: "POST" });
    showToast("Submission rejected.", "success");
    await Promise.all([fetchPendingSubmissions(), reloadData(), fetchAdminOverview()]);
  } catch (err) {
    showToast("Rejection failed: " + err.message, "error");
  }
}

function renderAdminLibrary() {
  const listEl = el("adminLibraryList");
  const showingEl = el("adminLibraryShowing");
  if (!listEl) return;
  listEl.innerHTML = "";

  const q = state.libraryFilterQ.trim().toLowerCase();
  const typeFilter = state.libraryFilterType;

  const filtered = state.allPapers.filter((p) => {
    if (typeFilter !== "all" && p.type !== typeFilter) return false;
    if (!q) return true;
    return (
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.subject && p.subject.toLowerCase().includes(q)) ||
      (p.code && p.code.toLowerCase().includes(q)) ||
      (p.branch && p.branch.toLowerCase().includes(q)) ||
      (p.contributor_name && p.contributor_name.toLowerCase().includes(q))
    );
  });

  const limit = state.libraryVisibleLimit || 100;
  const visibleRows = filtered.slice(0, limit);
  if (showingEl) showingEl.textContent = `Showing ${visibleRows.length} of ${filtered.length} (${state.allPapers.length} total)`;
  if (el("adminLibraryCount")) el("adminLibraryCount").textContent = state.allPapers.length;

  const loadMoreWrap = el("adminLibraryLoadMoreWrap");
  const loadMoreBtn = el("adminLibraryLoadMoreBtn");
  if (loadMoreWrap) {
    const remaining = filtered.length - visibleRows.length;
    loadMoreWrap.classList.toggle("hidden", remaining <= 0);
    if (loadMoreBtn && remaining > 0) {
      loadMoreBtn.textContent = `Load More (${remaining} remaining)`;
    }
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="admin-audit-empty">No published resources match the current filter.</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  visibleRows.forEach((p) => {
    const row = document.createElement("div");
    row.className = "admin-library-row";
    const typeLabel = TYPE_SHORT[p.type] || p.type.toUpperCase();
    row.innerHTML = `
      <div class="admin-library-col-resource">
        <div class="admin-library-title-row">
          <span class="paper-file-tag ${p.fileClass}">${p.fileType}</span>
          <span class="admin-library-title">${escapeHtml(p.title)}</span>
        </div>
        <div class="admin-library-meta">
          <span>${escapeHtml(p.subject)}</span>
          ${p.code ? `<span>&bull; <code>${escapeHtml(p.code)}</code></span>` : ""}
          <span>&bull; By <strong>${escapeHtml(p.contributor_name)}</strong></span>
        </div>
      </div>
      <div class="admin-library-col-branch">
        <span class="pending-branch-badge">${escapeHtml(p.branch || "CSE")}</span>
        <span class="pending-type-badge">${escapeHtml(typeLabel)}</span>
        <span class="pending-sem-badge">Sem ${p.semester}</span>
      </div>
      <div class="admin-library-col-downloads">
        <span class="admin-dl-chip">${p.downloads}</span>
      </div>
      <div class="admin-library-actions">
        <button type="button" class="btn-pending-inspect" data-lib-inspect="${p.id}" title="Inspect file">Inspect</button>
        <button type="button" class="btn-pending-edit" data-lib-edit="${p.id}" title="Edit metadata">Edit</button>
        <button type="button" class="btn-pending-reject" data-lib-delete="${p.id}" title="Delete resource">Delete</button>
      </div>
    `;
    fragment.appendChild(row);
  });
  listEl.appendChild(fragment);

  listEl.querySelectorAll("[data-lib-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => openAdminDocPreview(btn.dataset.libInspect));
  });
  listEl.querySelectorAll("[data-lib-edit]").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(btn.dataset.libEdit));
  });
  listEl.querySelectorAll("[data-lib-delete]").forEach((btn) => {
    btn.addEventListener("click", () => deletePaper(btn.dataset.libDelete));
  });
}

async function fetchAdminRequests() {
  const listEl = el("adminRequestsList");
  if (!listEl) return;
  listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px;">Loading requests & reports…</p>`;

  try {
    const data = await api("/api/admin/feedback");
    state.feedbackRequests = data.feedback || [];
    state.requestsCount = state.feedbackRequests.length;
    const reqBadge = el("adminRequestsCount");
    if (reqBadge) {
      reqBadge.textContent = state.requestsCount;
      reqBadge.classList.toggle("has-count", state.requestsCount > 0);
    }
    updateAdminKPIs();
    renderAdminRequestsList();
  } catch (err) {
    listEl.innerHTML = `<p class="form-error">Failed to load requests: ${escapeHtml(err.message)}</p>`;
  }
}

function renderAdminRequestsList() {
  const listEl = el("adminRequestsList");
  if (!listEl) return;
  listEl.innerHTML = "";

  const filter = state.requestFilter || "all";
  const filtered = state.feedbackRequests.filter((req) => {
    if (filter === "all") return true;
    if (filter === "report_issue") {
      return req.category !== "dmca_takedown" && req.category !== "request_paper";
    }
    return req.category === filter;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="admin-empty-state-card">
        <div class="admin-empty-icon-wrap" style="background: rgba(99, 102, 241, 0.12); color: #818cf8; border-color: rgba(99, 102, 241, 0.25);">
          <svg class="empty-svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </div>
        <h3 class="admin-empty-title">Zero Pending Inquiries 🎉</h3>
        <p class="admin-empty-subtitle">No pending student inquiries, missing paper requests, or takedown notices in this view.</p>
        <div class="admin-empty-actions">
          <button type="button" class="btn-admin-action" onclick="fetchAdminRequests()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
            Refresh Requests
          </button>
        </div>
      </div>
    `;
    return;
  }

  filtered.forEach((req) => {
    const card = document.createElement("div");
    const isDmca = req.category === "dmca_takedown";
    card.className = `pending-card-pro${isDmca ? " is-dmca-priority" : ""}`;
    const dateFormatted = new Date(req.created_at).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
    });
    card.innerHTML = `
      <div class="pending-card-header">
        <div class="pending-badge-group">
          <span class="file-type-pill ${isDmca ? 'file-pdf dmca-urgent-pill' : 'file-doc'}">${isDmca ? "⚠ " : ""}${escapeHtml(req.category.toUpperCase().replace('_', ' '))}</span>
          ${req.branch ? `<span class="pending-branch-badge">${escapeHtml(req.branch)}</span>` : ""}
        </div>
        <span class="pending-time-text">${dateFormatted}</span>
      </div>

      <div class="pending-body-section">
        <h4 class="pending-title-text">${escapeHtml(req.subject || "Resource Inquiry")}</h4>
        <p style="font-size:13px;color:#cbd5e1;margin:6px 0;line-height:1.5;">${escapeHtml(req.message)}</p>
      </div>

      ${req.attachment ? `
        <div style="margin: 2px 0 6px 0;">
          <button type="button" class="btn-request-attachment" data-req-inspect="${req.id}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
            Inspect Attached ${req.attachment.toLowerCase().endsWith('.pdf') ? 'PDF Document' : 'Photo / Screenshot'}
          </button>
        </div>
      ` : ""}

      <div class="pending-contributor-row">
        <div class="contributor-mini-avatar" style="background: rgba(245, 158, 11, 0.2); color: #fbbf24;">${getInitials(req.name || "ST")}</div>
        <div class="contributor-info-meta">
          <span class="contrib-label">From:</span>
          <strong class="contrib-name">${escapeHtml(req.name || "Anonymous")}</strong>
          ${req.contact ? `<span class="contrib-contact">&bull; Contact: ${escapeHtml(req.contact)}</span>` : ""}
        </div>
      </div>

      <div class="pending-actions-bar" style="justify-content: flex-end;">
        <button class="btn-pending-approve" data-resolve-req="${req.id}">✓ Mark as Resolved</button>
      </div>
    `;
    listEl.appendChild(card);
  });

  listEl.querySelectorAll("[data-req-inspect]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.feedbackRequests.find((r) => String(r.id) === String(btn.dataset.reqInspect));
      if (!item || !item.attachment) return;
      openAdminDocPreview(null, {
        title: item.subject || "Student Request Attachment",
        subject: item.category.replace('_', ' ').toUpperCase(),
        branch: item.branch || "",
        semester: "",
        type: "REQUEST",
        filename: item.attachment,
        original_name: item.attachment,
        contributor_name: item.name || "Student",
        isRequest: true
      });
    });
  });

  listEl.querySelectorAll("[data-resolve-req]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await api(`/api/admin/feedback/${btn.dataset.resolveReq}`, { method: "DELETE" });
        showToast("Request marked resolved!", "success");
        await Promise.all([fetchAdminRequests(), fetchAdminOverview()]);
      } catch (err) {
        showToast("Failed to resolve: " + err.message, "error");
      }
    });
  });
}

function renderAdminAuditLog() {
  const listEl = el("adminAuditLogList");
  if (!listEl) return;
  const attempts = state.recentAttempts || [];
  if (attempts.length === 0) {
    listEl.innerHTML = `<div class="admin-audit-empty">No recent sign-in activity recorded.</div>`;
    return;
  }
  listEl.innerHTML = attempts.map((a) => {
    const ok = Boolean(a.success);
    const ts = a.attempted_at ? new Date(a.attempted_at).toLocaleString("en-IN", {
      day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit"
    }) : "Unknown";
    return `
      <div class="admin-audit-row">
        <div class="audit-row-left">
          <span class="audit-status-pill ${ok ? "audit-ok" : "audit-fail"}">${ok ? "SUCCESS" : "BLOCKED / FAIL"}</span>
          <span class="audit-ip-text">${escapeHtml(a.ip || "Unknown IP")}</span>
        </div>
        <span class="audit-time-text">${escapeHtml(ts)}</span>
      </div>
    `;
  }).join("");
}

function switchAdminTab(tab) {
  state.activeAdminTab = tab;
  const meta = {
    dashboard: {
      title: "Overview",
      sub: "Live archive metrics, visitor analytics, and moderation health.",
    },
    pending: {
      title: "Pending Queue",
      sub: "Inspect, edit, and verify student submissions before publishing.",
    },
    library: {
      title: "Manage Library",
      sub: "Search, update metadata, or remove published academic resources.",
    },
    requests: {
      title: "Requests & DMCA",
      sub: "Review missing paper requests, bug reports, and takedown notices.",
    },
    account: {
      title: "Security & Audit",
      sub: "Manage admin credentials, password recovery, and sign-in activity.",
    },
  };
  if (meta[tab]) {
    if (el("adminSectionTitle")) el("adminSectionTitle").textContent = meta[tab].title;
    if (el("adminSectionSubtitle")) el("adminSectionSubtitle").textContent = meta[tab].sub;
  }

  const tabs = {
    dashboard: [el("adminTabDashboard"), el("adminDashboardSection")],
    pending: [el("adminTabPending"), el("adminPendingSection")],
    library: [el("adminTabLibrary"), el("adminLibrarySection")],
    requests: [el("adminTabRequests"), el("adminRequestsSection")],
    account: [el("adminTabAccount"), el("adminAccountSection")],
  };

  Object.entries(tabs).forEach(([key, [btn, sec]]) => {
    const isActive = key === tab;
    if (btn) {
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
    }
    if (sec) sec.classList.toggle("hidden", !isActive);
  });

  if (tab === "dashboard") renderAdminDashboard();
  if (tab === "library") renderAdminLibrary();
  if (tab === "requests") fetchAdminRequests();
  if (tab === "account") fetchAdminOverview();
}

// ---------------------------------------------------------------------
// Contributors Hall of Fame
// ---------------------------------------------------------------------
async function openContributorsWall() {
  openModal("contributorsModal");
  const listEl = el("contributorsList");
  if (!listEl) return;
  listEl.innerHTML = `<p style="text-align:center;color:var(--text-muted);padding:24px;">Loading top contributors…</p>`;

  try {
    const data = await api("/api/contributors");
    const list = data.contributors || [];
    renderContributorsList(list);
  } catch (err) {
    listEl.innerHTML = `<p class="form-error">Failed to load contributors.</p>`;
  }
}

function renderContributorsList(list) {
  const listEl = el("contributorsList");
  if (!listEl) return;
  listEl.innerHTML = "";

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="contributors-empty-box">
        <div class="empty-trophy">🏆</div>
        <div class="empty-trophy-title">No Contributors Yet</div>
        <p class="empty-trophy-desc">Be the very first student or faculty to upload an exam paper or revision notes to claim Rank #1!</p>
        <button type="button" class="btn btn-sm btn-primary" onclick="window.closeModal('contributorsModal'); window.openModal('uploadModal');" style="margin-top:8px;">
          + Share First Paper
        </button>
      </div>
    `;
    return;
  }

  list.forEach((c, idx) => {
    const rank = idx + 1;
    let rankBadgeHtml = "";
    if (rank === 1) {
      rankBadgeHtml = `<span class="rank-badge rank-gold" title="Rank 1">🥇</span>`;
    } else if (rank === 2) {
      rankBadgeHtml = `<span class="rank-badge rank-silver" title="Rank 2">🥈</span>`;
    } else if (rank === 3) {
      rankBadgeHtml = `<span class="rank-badge rank-bronze" title="Rank 3">🥉</span>`;
    } else {
      rankBadgeHtml = `<span class="rank-badge rank-num">#${rank}</span>`;
    }

    const initials = getInitials(c.contributor_name);
    const branches = c.branches ? c.branches.split(",").map(b => b.trim()).filter(Boolean) : ["CSE"];
    const branchTagsHtml = branches.map(b => `<span class="contributor-branch-chip">${escapeHtml(b)}</span>`).join("");

    const isTop = rank === 1;
    const card = document.createElement("div");
    card.className = `contributor-rank-card rank-${rank <= 3 ? rank : 'other'}`;
    card.innerHTML = `
      <div class="rank-badge-col">${rankBadgeHtml}</div>
      <div class="contributor-avatar-col">
        <div class="contributor-big-avatar">${initials}</div>
      </div>
      <div class="contributor-details">
        <div class="contributor-name-title">
          <span class="contributor-name">${escapeHtml(c.contributor_name)}</span>
          ${isTop ? '<span class="top-star-chip">★ Top Contributor</span>' : ''}
        </div>
        <div class="contributor-branches-text">
          <span class="branch-label">Dept:</span>
          ${branchTagsHtml}
        </div>
      </div>
      <div class="contributor-score-col">
        <span class="contributor-score">${c.count} ${c.count === 1 ? "paper" : "papers"}</span>
      </div>
    `;
    listEl.appendChild(card);
  });
}

// ---------------------------------------------------------------------
// Contextual Upload Opener
// ---------------------------------------------------------------------
window.openUploadForContext = function(branchCode, semesterNum, subject, typeKey) {
  syncUploadModalMode();
  if (branchCode && el("uploadBranch")) el("uploadBranch").value = branchCode;
  if (semesterNum && el("uploadSemester")) el("uploadSemester").value = semesterNum;
  if (subject && el("uploadSubject")) el("uploadSubject").value = subject;
  if (typeKey && typeKey !== "all" && el("uploadType")) el("uploadType").value = typeKey;
  openModal("uploadModal");
};

// ---------------------------------------------------------------------
// Event Bindings
// ---------------------------------------------------------------------
function bindEvents() {
  // Live Search Input
  const searchInput = el("searchInput");
  if (searchInput) {
    const debouncedSearch = debounce((val) => handleSearch(val), 160);
    searchInput.addEventListener("input", (e) => debouncedSearch(e.target.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const q = searchInput.value.trim().toLowerCase();
        if (q === "admin" || q === "/admin" || q === "admin login" || q === "login" || q.includes("@")) {
          e.preventDefault();
          state.adminDiscovered = true;
          if (el("adminBtn") && !state.isAdmin) el("adminBtn").classList.remove("hidden");
          openModal(state.isAdmin ? "moderationModal" : "loginModal");
        }
      }
    });
  }

  const clearSearchBtn = el("clearSearchBtn");
  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      handleSearch("");
    });
  }

  // Keyboard Shortcuts (Ctrl + K or / to search, Esc to close modals, Ctrl + Shift + A for Admin)
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    } else if (e.key === "/" && document.activeElement !== searchInput && !document.activeElement.matches("input, textarea, select")) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    } else if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
      // Secret Admin Shortcut: Ctrl + Shift + A
      e.preventDefault();
      state.adminDiscovered = true;
      if (el("adminBtn") && !state.isAdmin) el("adminBtn").classList.remove("hidden");
      openModal(state.isAdmin ? "moderationModal" : "loginModal");
    } else if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay:not(.hidden)").forEach((m) => {
        m.classList.add("hidden");
      });
    }
  });

  // Modal open handlers
  const openUploadModal = () => {
    window.openUploadModal();
  };

  const openUploadBtn = el("openUploadBtn");
  if (openUploadBtn) openUploadBtn.addEventListener("click", openUploadModal);

  const emptyActionBtn = el("emptyActionBtn");
  if (emptyActionBtn) emptyActionBtn.addEventListener("click", openUploadModal);

  const openContributorsBtn = el("openContributorsBtn");
  if (openContributorsBtn) openContributorsBtn.addEventListener("click", openContributorsWall);

  const requestPaperBtn = el("requestPaperBtn");
  if (requestPaperBtn) requestPaperBtn.addEventListener("click", () => openModal("requestModal"));

  // Admin access
  const adminBtn = el("adminBtn");
  if (adminBtn) adminBtn.addEventListener("click", () => openModal("loginModal"));

  const adminPill = el("adminPill");
  if (adminPill) adminPill.addEventListener("click", openModerationPanel);

  // Admin Tabs & Executive Controls
  const tabDashboard = el("adminTabDashboard");
  if (tabDashboard) tabDashboard.addEventListener("click", () => switchAdminTab("dashboard"));

  const tabPending = el("adminTabPending");
  if (tabPending) tabPending.addEventListener("click", () => switchAdminTab("pending"));

  const tabLibrary = el("adminTabLibrary");
  if (tabLibrary) tabLibrary.addEventListener("click", () => switchAdminTab("library"));

  const tabRequests = el("adminTabRequests");
  if (tabRequests) tabRequests.addEventListener("click", () => switchAdminTab("requests"));

  const tabAccount = el("adminTabAccount");
  if (tabAccount) tabAccount.addEventListener("click", () => switchAdminTab("account"));

  document.querySelectorAll("[data-kpi-tab]").forEach((card) => {
    card.addEventListener("click", () => switchAdminTab(card.dataset.kpiTab));
  });

  const adminQuickPublishBtn = el("adminQuickPublishBtn");
  if (adminQuickPublishBtn) {
    adminQuickPublishBtn.addEventListener("click", () => {
      closeModal("moderationModal");
      openUploadModal();
    });
  }

  const dashQuickPublishBtn = el("dashQuickPublishBtn");
  if (dashQuickPublishBtn) {
    dashQuickPublishBtn.addEventListener("click", () => {
      closeModal("moderationModal");
      openUploadModal();
    });
  }

  const dashSyncNowBtn = el("dashSyncNowBtn");
  if (dashSyncNowBtn) {
    dashSyncNowBtn.addEventListener("click", () => {
      if (el("adminRefreshAllBtn")) el("adminRefreshAllBtn").click();
    });
  }

  document.querySelectorAll("[data-traffic-metric]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.trafficMetric = btn.dataset.trafficMetric === "views" ? "views" : "visitors";
      renderAdminTraffic();
    });
  });

  const glassToggleViews = el("glassToggleViews");
  if (glassToggleViews) {
    glassToggleViews.addEventListener("change", () => {
      state.trafficMetric = glassToggleViews.checked ? "views" : "visitors";
      renderAdminTraffic();
    });
  }

  const glassToggleSemGaps = el("glassToggleSemGaps");
  if (glassToggleSemGaps) {
    glassToggleSemGaps.addEventListener("change", () => {
      state.highlightSemGaps = glassToggleSemGaps.checked;
      renderAdminDashboard();
    });
  }

  const adminRefreshAllBtn = el("adminRefreshAllBtn");
  if (adminRefreshAllBtn) {
    adminRefreshAllBtn.addEventListener("click", async () => {
      adminRefreshAllBtn.classList.add("is-spinning");
      try {
        await Promise.all([
          fetchAllPapers(),
          fetchPendingSubmissions(),
          fetchAdminRequests(),
          fetchAdminOverview(),
        ]);
        if (state.activeAdminTab === "library") renderAdminLibrary();
        showToast("Admin console synced.", "success");
      } finally {
        adminRefreshAllBtn.classList.remove("is-spinning");
      }
    });
  }

  const adminPendingSearch = el("adminPendingSearch");
  if (adminPendingSearch) {
    adminPendingSearch.addEventListener("input", debounce((e) => {
      state.pendingFilterQ = e.target.value || "";
      renderPendingList();
    }, 120));
  }

  const adminSelectAllPending = el("adminSelectAllPending");
  if (adminSelectAllPending) {
    adminSelectAllPending.addEventListener("change", () => {
      const boxes = document.querySelectorAll(".pending-select-cb");
      boxes.forEach((cb) => {
        cb.checked = adminSelectAllPending.checked;
        const id = String(cb.dataset.selectId);
        if (cb.checked) state.selectedPendingIds.add(id);
        else state.selectedPendingIds.delete(id);
      });
      syncBulkSelectionUI();
    });
  }

  const adminBulkApproveBtn = el("adminBulkApproveBtn");
  if (adminBulkApproveBtn) adminBulkApproveBtn.addEventListener("click", () => runBulkModeration("approve"));

  const adminBulkRejectBtn = el("adminBulkRejectBtn");
  if (adminBulkRejectBtn) adminBulkRejectBtn.addEventListener("click", () => runBulkModeration("reject"));

  const adminLibrarySearch = el("adminLibrarySearch");
  if (adminLibrarySearch) {
    adminLibrarySearch.addEventListener("input", debounce((e) => {
      state.libraryFilterQ = e.target.value || "";
      state.libraryVisibleLimit = 100;
      renderAdminLibrary();
    }, 120));
  }

  const adminLibraryTypeFilter = el("adminLibraryTypeFilter");
  if (adminLibraryTypeFilter) {
    adminLibraryTypeFilter.addEventListener("change", (e) => {
      state.libraryFilterType = e.target.value || "all";
      state.libraryVisibleLimit = 100;
      renderAdminLibrary();
    });
  }

  const adminLibraryLoadMoreBtn = el("adminLibraryLoadMoreBtn");
  if (adminLibraryLoadMoreBtn) {
    adminLibraryLoadMoreBtn.addEventListener("click", () => {
      state.libraryVisibleLimit = (state.libraryVisibleLimit || 100) + 100;
      renderAdminLibrary();
    });
  }

  document.querySelectorAll("[data-req-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-req-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.requestFilter = btn.dataset.reqFilter || "all";
      renderAdminRequestsList();
    });
  });

  const newPasswordInput = el("newPassword");
  if (newPasswordInput) {
    newPasswordInput.addEventListener("input", () => {
      const val = newPasswordInput.value || "";
      const fill = el("passwordStrengthFill");
      const text = el("passwordStrengthText");
      if (!fill || !text) return;
      let score = 0;
      if (val.length >= 8) score++;
      if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
      if (/\d/.test(val)) score++;
      if (/[^A-Za-z0-9]/.test(val)) score++;
      const labels = ["Minimum 8 characters", "Weak password", "Fair password", "Strong password", "Executive strength"];
      const colors = ["#475569", "#ef4444", "#f59e0b", "#38bdf8", "#10b981"];
      fill.style.width = val.length === 0 ? "0%" : `${Math.max(20, score * 25)}%`;
      fill.style.background = colors[score];
      text.textContent = val.length === 0 ? labels[0] : labels[score];
      text.style.color = val.length === 0 ? "#64748b" : colors[score];
    });
  }

  // Document Inspector Zoom & Rotate Controls
  const zoomIn = el("previewZoomInBtn");
  if (zoomIn) {
    zoomIn.addEventListener("click", () => {
      previewImageZoom = Math.min(3.5, Number((previewImageZoom + 0.25).toFixed(2)));
      applyImageTransform();
    });
  }

  const zoomOut = el("previewZoomOutBtn");
  if (zoomOut) {
    zoomOut.addEventListener("click", () => {
      previewImageZoom = Math.max(0.4, Number((previewImageZoom - 0.25).toFixed(2)));
      applyImageTransform();
    });
  }

  const rotateBtn = el("previewRotateBtn");
  if (rotateBtn) {
    rotateBtn.addEventListener("click", () => {
      previewImageRotate = (previewImageRotate + 90) % 360;
      applyImageTransform();
    });
  }

  const resetBtn = el("previewResetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetImageInspectorState);
  }

  // Modal close handlers
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  // Public Upload Form
  const uploadForm = el("uploadForm");
  if (uploadForm) {
    uploadForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errorEl = el("uploadError");
      if (errorEl) errorEl.classList.add("hidden");

      const contributorNameVal = state.isAdmin ? "Admin" : (el("uploadContributorName").value || "").trim();
      const contributorContactVal = state.isAdmin ? "" : (el("uploadContributorContact").value || "").trim();
      const titleVal = (el("uploadTitle").value || "").trim();
      const subjectVal = (el("uploadSubject").value || "").trim();

      if (!state.isAdmin && !contributorNameVal) {
        if (errorEl) {
          errorEl.textContent = "Please enter your contributor name.";
          errorEl.classList.remove("hidden");
        }
        return;
      }
      if (!titleVal || !subjectVal) {
        if (errorEl) {
          errorEl.textContent = "Title and Subject are required.";
          errorEl.classList.remove("hidden");
        }
        return;
      }

      const fileInput = el("uploadFile");
      const file = fileInput && fileInput.files ? fileInput.files[0] : null;
      if (!file) {
        if (errorEl) {
          errorEl.textContent = "Please select a file to upload.";
          errorEl.classList.remove("hidden");
        }
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        if (errorEl) {
          errorEl.textContent = `File size (${(file.size / (1024 * 1024)).toFixed(1)} MB) is too large. Max limit is 5MB.`;
          errorEl.classList.remove("hidden");
        }
        return;
      }

      const submitBtn = uploadForm.querySelector("button[type=submit]");
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;

      try {
        let directFileUrl = "";

        // Attempt 1: Direct Cloudinary Upload (Bypasses Vercel 4.5MB limit & function timeout completely)
        try {
          submitBtn.textContent = "Connecting to storage...";
          const signRes = await fetch("/api/cloudinary-sign", { credentials: "same-origin" });
          const signData = await signRes.json().catch(() => ({}));
          if (signData && signData.enabled && signData.signature) {
            submitBtn.textContent = `Uploading file (${(file.size / (1024 * 1024)).toFixed(1)} MB)...`;
            const cData = new FormData();
            cData.append("file", file);
            cData.append("api_key", signData.api_key);
            cData.append("timestamp", signData.timestamp);
            cData.append("signature", signData.signature);
            cData.append("folder", signData.folder || "quantum_hub");
            if (signData.allowed_formats) {
              cData.append("allowed_formats", signData.allowed_formats);
            }

            const cRes = await fetch(`https://api.cloudinary.com/v1_1/${signData.cloud_name}/auto/upload`, {
              method: "POST",
              body: cData,
            });
            const cResult = await cRes.json().catch(() => ({}));
            if (cRes.ok && cResult.secure_url) {
              directFileUrl = cResult.secure_url;
            } else if (cResult.error && cResult.error.message) {
              throw new Error(`Cloud storage upload failed: ${cResult.error.message}`);
            }
          }
        } catch (cErr) {
          console.warn("Direct upload notice:", cErr);
          if (cErr.message && cErr.message.includes("Cloud storage")) {
            throw cErr;
          }
        }

        let res;
        if (directFileUrl) {
          // Direct upload succeeded -> Send lightweight JSON to Vercel (zero timeout, zero 4.5MB limit!)
          submitBtn.textContent = "Publishing to Hub...";
          const jsonBody = {
            contributor_name: contributorNameVal,
            contributor_contact: contributorContactVal,
            title: titleVal,
            branch: el("uploadBranch").value,
            semester: el("uploadSemester").value,
            subject: subjectVal,
            code: el("uploadCode").value.trim(),
            type: el("uploadType").value,
            file_url: directFileUrl,
            original_name: file.name,
          };
          res = await fetch("/api/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(jsonBody),
          });
        } else {
          // Fallback: Upload via Vercel server
          if (file.size > 4.2 * 1024 * 1024) {
            throw new Error(`File size (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds Vercel's 4.5MB limit. Please compress file or check Cloudinary credentials.`);
          }
          submitBtn.textContent = "Uploading Resource...";
          const formData = new FormData();
          formData.append("contributor_name", contributorNameVal);
          formData.append("contributor_contact", contributorContactVal);
          formData.append("title", titleVal);
          formData.append("branch", el("uploadBranch").value);
          formData.append("semester", el("uploadSemester").value);
          formData.append("subject", subjectVal);
          formData.append("code", el("uploadCode").value.trim());
          formData.append("type", el("uploadType").value);
          formData.append("file", file);

          res = await fetch("/api/upload", {
            method: "POST",
            credentials: "same-origin",
            body: formData,
          });
        }

        let data = {};
        const text = await res.text();
        try {
          data = JSON.parse(text);
        } catch {
          if (res.status === 413 || text.toLowerCase().includes("too large") || text.toLowerCase().includes("entity")) {
            throw new Error("File Too Large (413): Serverless requests cannot exceed 4.5MB directly. Please compress the file.");
          } else if (res.status === 504 || text.toLowerCase().includes("exceeded") || text.toLowerCase().includes("timeout")) {
            throw new Error("Upload Timeout (504): Upload took too long. Please try again.");
          } else if (!res.ok) {
            throw new Error(`Server Error (${res.status}): Unexpected response from server. Please check server logs.`);
          } else {
            throw new Error("Invalid response received from server.");
          }
        }

        if (!res.ok) throw new Error(data.error || "Upload failed.");

        closeModal("uploadModal");
        uploadForm.reset();
        resetFileDropzone();

        if (data.status === "pending") {
          showToast(data.message || "Submitted for moderation! Thanks for contributing.", "success");
        } else {
          showToast(data.message || "Resource published directly as Admin!", "success");
        }
        await reloadData();
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message;
          errorEl.classList.remove("hidden");
        }
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }

  // File Dropzone Interaction
  const dropzone = el("fileDropzone");
  const fileInput = el("uploadFile");

  if (dropzone && fileInput) {
    dropzone.addEventListener("click", () => fileInput.click());

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.classList.add("dragover");
    });

    dropzone.addEventListener("dragleave", () => {
      dropzone.classList.remove("dragover");
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        handleFileSelected();
      }
    });

    fileInput.addEventListener("change", handleFileSelected);
  }

  function handleFileSelected() {
    const file = fileInput.files[0];
    if (!file) { resetFileDropzone(); return; }
    const errorEl = el("uploadError");
    if (file.size > 5 * 1024 * 1024) {
      if (errorEl) {
        errorEl.textContent = `File size (${(file.size / (1024 * 1024)).toFixed(1)} MB) exceeds 5MB limit. Please select a file under 5MB.`;
        errorEl.classList.remove("hidden");
      }
      fileInput.value = "";
      resetFileDropzone();
      return;
    }
    if (errorEl) errorEl.classList.add("hidden");
    if (el("fileDropzoneEmpty")) el("fileDropzoneEmpty").classList.add("hidden");
    if (el("fileDropzonePreview")) el("fileDropzonePreview").classList.remove("hidden");
    if (dropzone) dropzone.classList.add("has-file");
    if (el("filePreviewName")) el("filePreviewName").textContent = file.name;
    if (el("filePreviewMeta")) el("filePreviewMeta").textContent = `${(file.size / (1024 * 1024)).toFixed(2)} MB • Click to change`;
  }

  // DMCA Takedown Notice Form
  const dmcaForm = el("dmcaForm");
  if (dmcaForm) {
    dmcaForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = el("dmcaStatusMsg");
      if (statusEl) statusEl.classList.add("hidden");

      const payload = {
        category: "dmca_takedown",
        name: el("dmcaName").value.trim(),
        contact: el("dmcaContact").value.trim(),
        subject: el("dmcaSubject").value.trim(),
        message: el("dmcaMessage").value.trim(),
      };

      try {
        await api("/api/feedback", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        showToast("Takedown notice submitted. Our team will review within 24 hours.", "success");
        closeModal("dmcaModal");
        dmcaForm.reset();
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = err.message;
          statusEl.classList.remove("hidden");
        }
      }
    });
  }

  // Missing Paper Request Form
  const requestForm = el("requestForm");
  if (requestForm) {
    requestForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = el("requestStatusMsg");
      if (statusEl) statusEl.classList.add("hidden");

      const fileInput = el("requestFile");
      const hasFile = fileInput && fileInput.files && fileInput.files.length > 0;

      try {
        if (hasFile) {
          if (fileInput.files[0].size > 5 * 1024 * 1024) {
            throw new Error(`Attached file (${(fileInput.files[0].size / (1024 * 1024)).toFixed(1)} MB) exceeds 5MB limit.`);
          }
          const formData = new FormData();
          formData.append("category", el("requestCategory").value);
          formData.append("name", el("requestName").value.trim());
          formData.append("contact", el("requestContact").value.trim());
          formData.append("subject", el("requestSubject").value.trim());
          formData.append("branch", el("requestBranch").value.trim());
          formData.append("message", el("requestMessage").value.trim());
          formData.append("file", fileInput.files[0]);

          const res = await fetch("/api/feedback", {
            method: "POST",
            credentials: "same-origin",
            body: formData,
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Submission failed.");
        } else {
          const payload = {
            category: el("requestCategory").value,
            name: el("requestName").value.trim(),
            contact: el("requestContact").value.trim(),
            subject: el("requestSubject").value.trim(),
            branch: el("requestBranch").value.trim(),
            message: el("requestMessage").value.trim(),
          };
          await api("/api/feedback", {
            method: "POST",
            body: JSON.stringify(payload),
          });
        }

        showToast("Request received! We'll notify the student community.", "success");
        closeModal("requestModal");
        requestForm.reset();
      } catch (err) {
        if (statusEl) {
          statusEl.textContent = err.message;
          statusEl.classList.remove("hidden");
        }
      }
    });
  }

  // ---------------------------------------------------------------------
  // Firebase Auth Helper
  // ---------------------------------------------------------------------
  let firebaseAuthInstance = null;

  function getFirebaseAuth() {
    if (firebaseAuthInstance) return firebaseAuthInstance;
    const cfg = window.FIREBASE_CONFIG;
    if (cfg && cfg.apiKey && cfg.projectId && typeof firebase !== "undefined") {
      try {
        if (!firebase.apps || !firebase.apps.length) {
          firebase.initializeApp(cfg);
        }
        firebaseAuthInstance = firebase.auth();
        return firebaseAuthInstance;
      } catch (err) {
        console.warn("[Firebase] Initialization notice:", err);
      }
    }
    return null;
  }

  // Admin Login Form
  const loginForm = el("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = el("loginEmail").value.trim();
      const password = el("loginPassword").value;
      const errorEl = el("loginError");
      const submitBtn = loginForm.querySelector("button[type=submit]");
      const originalText = submitBtn ? submitBtn.textContent : "Sign in to Moderation";

      if (errorEl) errorEl.classList.add("hidden");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Authenticating...";
      }

      try {
        const auth = getFirebaseAuth();
        let payload = { email, password };

        if (auth) {
          try {
            const userCred = await auth.signInWithEmailAndPassword(email, password);
            const idToken = await userCred.user.getIdToken();
            payload = { email: userCred.user.email || email, idToken: idToken };
          } catch (fbErr) {
            let userMessage = fbErr.message;
            if (fbErr.code === "auth/invalid-credential" || fbErr.code === "auth/wrong-password" || fbErr.code === "auth/user-not-found") {
              userMessage = "Invalid admin email or password.";
            } else if (fbErr.code === "auth/too-many-requests") {
              userMessage = "Too many attempts. Access temporarily locked. Try again later.";
            } else if (fbErr.code === "auth/invalid-email") {
              userMessage = "Please enter a valid email address.";
            } else if (fbErr.code === "auth/network-request-failed") {
              userMessage = "Network error. Please check your internet connection.";
            }
            throw new Error(userMessage);
          }
        }

        const loginData = await api("/api/login", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        state.isAdmin = true;
        if (loginData && loginData.email) state.adminEmail = loginData.email;
        else if (payload.email) state.adminEmail = payload.email;
        closeModal("loginModal");
        loginForm.reset();
        const lp = el("loginPassword");
        const lpBtn = el("loginPasswordToggleBtn");
        if (lp && lp.type !== "password") {
          window.togglePasswordVisibility("loginPassword", lpBtn);
        }
        updateAdminUI();
        showToast("Signed in as Administrator.", "success");
        await Promise.all([fetchPendingSubmissions(), fetchAdminOverview()]);
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message;
          errorEl.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }
    });
  }

  // Admin Forgot Password (Firebase Auth)
  const forgotPasswordLink = el("forgotPasswordLink");
  if (forgotPasswordLink) {
    forgotPasswordLink.addEventListener("click", async (e) => {
      e.preventDefault();
      const email = el("loginEmail").value.trim();
      const errorEl = el("loginError");
      if (!email) {
        if (errorEl) {
          errorEl.textContent = "Please enter your admin email above first, then click 'Forgot password?'.";
          errorEl.classList.remove("hidden");
        }
        return;
      }

      try {
        const auth = getFirebaseAuth();
        if (auth) {
          await auth.sendPasswordResetEmail(email);
          showToast(`Password reset link sent to ${email}`, "success");
          if (errorEl) errorEl.classList.add("hidden");
        } else {
          showToast("Firebase Auth could not be loaded. Please refresh the page.", "error");
        }
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message || "Failed to send reset link.";
          errorEl.classList.remove("hidden");
        }
      }
    });
  }

  // Admin Change Password Form
  const changePasswordForm = el("changePasswordForm");
  if (changePasswordForm) {
    changePasswordForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const current = (el("currentPassword")?.value || "").trim();
      const newPwd = el("newPassword")?.value || "";
      const confirmPwd = el("confirmNewPassword") ? el("confirmNewPassword").value : newPwd;
      const msgEl = el("changePasswordMsg");
      const submitBtn = el("btnChangePasswordSubmit");
      const origContent = submitBtn ? submitBtn.innerHTML : "Save New Password";

      if (msgEl) msgEl.classList.add("hidden");

      if (newPwd.length < 8) {
        if (msgEl) {
          msgEl.textContent = "New password must be at least 8 characters.";
          msgEl.classList.remove("hidden");
        }
        return;
      }

      if (newPwd !== confirmPwd) {
        if (msgEl) {
          msgEl.textContent = "New passwords do not match. Please re-enter.";
          msgEl.classList.remove("hidden");
        }
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span>Updating Password...</span>`;
      }

      try {
        const auth = getFirebaseAuth();
        if (auth && auth.currentUser) {
          await auth.currentUser.updatePassword(newPwd);
        }
        await api("/api/change-password", {
          method: "POST",
          body: JSON.stringify({ current_password: current, new_password: newPwd }),
        });
        showToast("Password updated successfully!", "success");
        changePasswordForm.reset();
      } catch (err) {
        if (msgEl) {
          msgEl.textContent = err.message;
          msgEl.classList.remove("hidden");
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = origContent;
        }
      }
    });
  }

  // Password Visibility Eye Toggle Helper
  window.togglePasswordVisibility = function(inputId, btnEl) {
    const inp = el(inputId);
    if (!inp) return;
    const isPass = inp.type === "password";
    inp.type = isPass ? "text" : "password";
    if (btnEl) {
      btnEl.setAttribute("aria-pressed", String(isPass));
      btnEl.setAttribute("aria-label", isPass ? "Hide password" : "Show password");
      btnEl.innerHTML = isPass ? `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
      ` : `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      `;
    }
  };

  const loginPasswordToggleBtn = el("loginPasswordToggleBtn");
  if (loginPasswordToggleBtn) {
    loginPasswordToggleBtn.addEventListener("click", () => {
      window.togglePasswordVisibility("loginPassword", loginPasswordToggleBtn);
    });
  }

  // Admin Quick Password Reset Email (Security Tab)
  const adminSendResetBtn = el("adminSendResetBtn");
  if (adminSendResetBtn) {
    adminSendResetBtn.addEventListener("click", async () => {
      const email = state.adminEmail;
      if (!email) {
        showToast("Admin email not available for active session.", "error");
        return;
      }
      const origText = adminSendResetBtn.innerHTML;
      adminSendResetBtn.disabled = true;
      adminSendResetBtn.textContent = "Sending link...";
      try {
        const auth = getFirebaseAuth();
        if (auth) {
          await auth.sendPasswordResetEmail(email);
          showToast(`Password reset link dispatched to ${email}`, "success");
        } else {
          showToast("Firebase Auth could not be initialized.", "error");
        }
      } catch (err) {
        showToast(err.message || "Failed to send reset link.", "error");
      } finally {
        adminSendResetBtn.disabled = false;
        adminSendResetBtn.innerHTML = origText;
      }
    });
  }

  // Admin Logout (shared handler for Sidebar, Topbar, and Security Tab)
  async function performAdminLogout() {
    try {
      const auth = getFirebaseAuth();
      if (auth) {
        await auth.signOut();
      }
    } catch (e) {
      console.warn("Firebase signout notice:", e);
    }
    await api("/api/logout", { method: "POST" });
    state.isAdmin = false;
    state.adminEmail = "";
    state.adminDiscovered = false;
    closeModal("moderationModal");
    updateAdminUI();
    showToast("Signed out of Admin Portal.", "success");
  }

  ["logoutBtn", "sidebarLogoutBtn", "topbarLogoutBtn"].forEach((btnId) => {
    const btn = el(btnId);
    if (btn) btn.addEventListener("click", performAdminLogout);
  });

  // Admin Edit Form
  const editForm = el("editForm");
  if (editForm) {
    editForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const errorEl = el("editError");
      if (errorEl) errorEl.classList.add("hidden");

      const id = el("editPaperId").value;
      const payload = {
        title: el("editTitle").value.trim(),
        branch: el("editBranch").value,
        semester: el("editSemester").value,
        subject: el("editSubject").value.trim(),
        code: el("editCode").value.trim(),
        type: el("editType").value,
        contributor_name: el("editContributorName").value.trim(),
      };

      try {
        await api(`/api/papers/${id}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        closeModal("editModal");
        editForm.reset();
        showToast("Changes saved successfully.", "success");
        await reloadData();
        if (el("moderationModal") && !el("moderationModal").classList.contains("hidden")) {
          await fetchPendingSubmissions();
        }
      } catch (err) {
        if (errorEl) {
          errorEl.textContent = err.message;
          errorEl.classList.remove("hidden");
        }
      }
    });
  }
}

function resetFileDropzone() {
  if (el("fileDropzoneEmpty")) el("fileDropzoneEmpty").classList.remove("hidden");
  if (el("fileDropzonePreview")) el("fileDropzonePreview").classList.add("hidden");
  const dropzone = el("fileDropzone");
  if (dropzone) dropzone.classList.remove("has-file");
}

window.openModal = function(id) {
  const m = el(id);
  if (m) m.classList.remove("hidden");
};

window.closeModal = function(id) {
  const m = el(id);
  if (m) m.classList.add("hidden");
  if (id === "adminDocPreviewModal") {
    const f = el("previewPdfFrame");
    if (f) f.src = "about:blank";
    const img = el("previewImageEl");
    if (img) img.src = "";
  }
};

window.openUploadModal = function() {
  syncUploadModalMode();
  if (state.folderBranch && el("uploadBranch")) {
    el("uploadBranch").value = state.folderBranch.code || state.folderBranch.name;
  }
  if (state.folderSem && el("uploadSemester")) {
    el("uploadSemester").value = state.folderSem;
  }
  if (state.folderSubject && el("uploadSubject")) {
    el("uploadSubject").value = state.folderSubject;
  }
  if (state.folderCategoryKey && state.folderCategoryKey !== "all" && el("uploadType")) {
    el("uploadType").value = state.folderCategoryKey;
  }
  window.openModal("uploadModal");
};

window.openContributorsWall = openContributorsWall;
window.openModerationPanel = openModerationPanel;

function setViewMode(mode) {
  state.viewMode = mode;
  if (mode === "folders") {
    const folderView = el("folderDirectoryView");
    const papersGrid = el("papersGrid");
    if (folderView) folderView.classList.remove("hidden");
    if (papersGrid) papersGrid.classList.add("hidden");
    renderFolderDirectory();
  }
}
window.setViewMode = setViewMode;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// ---------------------------------------------------------------------
// Initialization
// ---------------------------------------------------------------------
(async function init() {
  initTheme();
  bindEvents();
  buildFilterUI();

  // Instant Check: If navigated via /admin, ?admin, or #admin, reveal admin immediately
  const path = window.location.pathname.toLowerCase();
  const search = window.location.search.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const isAdminUrl = path === "/admin" || path === "/admin/" || path.endsWith("/admin") || search.includes("admin") || hash.includes("admin");

  if (isAdminUrl) {
    state.adminDiscovered = true;
    if (el("adminBtn")) el("adminBtn").classList.remove("hidden");
    openModal("loginModal");
  }

  const loadingEl = el("loadingState");
  if (loadingEl) loadingEl.classList.remove("hidden");

  try {
    await Promise.all([checkSession(), fetchAllPapers()]);
    setViewMode("folders"); // start in folder explorer mode
    if (!state.isAdmin) {
      fetch("/api/visit", { method: "POST", credentials: "same-origin" }).catch(() => {});
    }
  } finally {
    if (loadingEl) loadingEl.classList.add("hidden");
  }
})();