// IT job list for /r/jobs (Instagram "JOBS" DM link). JOB DROP series on @confuse__coder.dev.
// Rules: official link wherever possible, every entry has posted / last date / last checked.
// Remove an entry as soon as its link is dead. A passed lastDate moves to "Closed" by itself (isClosed). Update UPDATED on every change.

export const UPDATED = "22 Dec 2026";

export type Job = {
  company: string;
  role: string;
  where: string;
  exp: string;
  pay?: string;
  posted?: string; // "20 Nov"
  lastDate?: string; // real deadline, e.g. "14 Dec 2026"; omit = rolling
  status?: "confirmed" | "reported";
  note?: string;
  url: string;
  via: string; // site the link opens
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Last moment (India time) of "14 Dec 2026", or null for a rolling job. */
export function deadline(j: Pick<Job, "lastDate">): number | null {
  const m = j.lastDate?.match(/^(\d{1,2}) (\w{3}) (\d{4})$/);
  if (!m) return null;
  return Date.UTC(+m[3], MONTHS.indexOf(m[2]), +m[1] + 1) - 5.5 * 3600 * 1000;
}

export function isClosed(j: Pick<Job, "lastDate">, now: number): boolean {
  const d = deadline(j);
  return d !== null && now >= d;
}

// Exams, drives and campus programmes (freshers / 0-2 yrs)
export const DRIVES: Job[] = [
  {
    company: "TCS",
    role: "TCS iON NQT (December test)",
    where: "Online / test centres",
    exp: "Final year + freshers",
    lastDate: "14 Dec 2026",
    status: "confirmed",
    note: "Test date 25 Dec 2026. The November test (24 Nov) registration closed on 12 Nov.",
    url: "https://www.tcsion.com/hub/national-qualifier-test/",
    via: "tcsion.com",
  },
  {
    company: "TCS",
    role: "CodeVita Season 14",
    where: "Online coding contest",
    exp: "Students",
    status: "confirmed",
    note: "Registration open on the TCS entry-level careers page. Top performers get interview calls.",
    url: "https://www.tcs.com/careers/india/entry-level",
    via: "tcs.com",
  },
  {
    company: "Infosys",
    role: "Graduate hiring (Systems Engineer)",
    where: "India",
    exp: "Freshers · 2027 batch reported",
    status: "reported",
    note: "Infosys hired ~8,000 freshers in Jul–Sep 2026, FY27 target 20,000.",
    url: "https://www.infosys.com/careers/graduates.html",
    via: "infosys.com",
  },
  {
    company: "Cognizant",
    role: "GenC / entry-level roles",
    where: "India",
    exp: "Freshers · 2027 batch reported",
    status: "reported",
    url: "https://careers.cognizant.com/india-en/",
    via: "careers.cognizant.com",
  },
  {
    company: "Cognizant",
    role: "Analyst Trainee (service desk, not coding)",
    where: "India",
    exp: "BCA / BSc / BCom / BA / BBA · 2024, 2025, 2026 batch",
    status: "confirmed",
    note: "Any 3-year degree, minimum 50%. No service bond.",
    url: "https://app.joinsuperset.com/company/cognizant/AT-UG3-2026.html",
    via: "Superset (official Cognizant page)",
  },
  {
    company: "Accenture",
    role: "Associate Software Engineer (early career)",
    where: "India",
    exp: "Freshers",
    status: "confirmed",
    note: "Hires all year (rolling), no fixed season.",
    url: "https://www.accenture.com/in-en/careers/life-at-accenture/entry-level",
    via: "accenture.com",
  },
  {
    company: "HCLTech",
    role: "Careers (freshers + experienced)",
    where: "India",
    exp: "All levels",
    note: "6,136 freshers joined in Jul–Sep 2026; plans 10–11k this year.",
    url: "https://careers.hcltech.com/",
    via: "careers.hcltech.com",
  },
  {
    company: "Wipro",
    role: "Careers (Elite NLTH for freshers)",
    where: "India",
    exp: "Freshers",
    url: "https://careers.wipro.com/",
    via: "careers.wipro.com",
  },
];

// Live fresher openings (0–2 yrs welcome). Naukri listings: open, then use "Apply on company site" when shown.
export const FRESHER: Job[] = [
  {company: "Autodesk", role: "Software Engineer - Intelligent Experiences (26WD102347)", where: "Bengaluru", exp: "Entry level · little or no prior professional experience required · Bachelor's in CS, IT, software engineering or related", status: "confirmed", note: "Basics of one programming language, DSA, OOP and APIs. Academic projects or internships preferred. Checked 22 Dec 2026.", url: "https://jobs.autodesk.com/careers/job/1443154935815", via: "jobs.autodesk.com"},
  {company: "Oracle", role: "Software Developer Engineer (Job 352946)", where: "Bengaluru", exp: "0 to 2+ years", status: "confirmed", note: "Work on distributed systems with guidance from senior engineers. Checked 22 Dec 2026.", url: "https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/jobsearch/job/352946/", via: "Oracle Careers (oraclecloud.com)"},
  {company: "Deloitte", role: "Business Analyst, AI & Data (62350944)", where: "Gurugram", exp: "0-2 years · BTech / MBA", status: "confirmed", note: "Jira, Confluence and Excel; Power BI or Tableau is a plus. Checked 22 Dec 2026.", url: "https://southasiacareers.deloitte.com/job/Gurugram-Analyst-Business-Analysis-Gurugram-Artificial-Intelligence-&-Data-Robotics-Process-Automatio/62350944/", via: "southasiacareers.deloitte.com"},
  {company: "Citi", role: "Java Full Stack Developer - Spring Boot & Angular (Job Req 261013933)", where: "Chennai · hybrid", exp: "0-2 years · Bachelor's degree or equivalent", posted: "18 Dec", status: "confirmed", note: "Hands-on Java, Spring Boot and Angular. Checked 21 Dec 2026.", url: "https://jobs.citi.com/job/-/-/287/104755437920", via: "jobs.citi.com"},
  {company: "Cashfree Payments", role: "Technical Solution Engineer 1", where: "Bengaluru · on-site", exp: "0-1 years", status: "confirmed", note: "Java, Unix/Linux, and SQL queries for debugging. Checked 21 Dec 2026.", url: "https://careers.kula.ai/cashfree/70889-technical-solution-engineer-1", via: "careers.kula.ai (official)"},
  {company: "10decoders", role: "Full Stack Developer (Fresher)", where: "Madurai · work from office", exp: "0-1 year · final-year students or 2025/2026 graduates · BE / BTech / MCA / BCA / BSc in CS, IT or related", status: "confirmed", note: "Any one backend (Node.js / Java / Python / .NET), SQL or MongoDB, and a portfolio / GitHub link. Checked 21 Dec 2026.", url: "https://10decoders.keka.com/careers/jobdetails/149847", via: "10decoders.keka.com"},
  {company: "Red Hat", role: "Apprentice - Associate Data Scientist, AI & Data (R-061138)", where: "Pune · on-site", exp: "2026 batch · BE / BTech in CS, IT, AI, data science or related · no prior job (no PF / UAN)", posted: "16 Dec", status: "confirmed", note: "6-month apprenticeship that may convert to full time. Checked 21 Dec 2026.", url: "https://redhat.wd5.myworkdayjobs.com/en-US/jobs/job/Pune---Tower-6/Apprentice---Associate-Data-Scientist--AI---Data-_R-061138", via: "redhat.wd5.myworkdayjobs.com"},
  {company: "Konecranes", role: "Trainee, AI & PLM Development (fixed term)", where: "Pune · hybrid", exp: "0-1 year", posted: "18 Dec", status: "confirmed", note: "Fixed-term trainee role. Checked 21 Dec 2026.", url: "https://jobs.smartrecruiters.com/Konecranes/744000167858339", via: "jobs.smartrecruiters.com (official)"},
  {company: "NOV Digital Technologies", role: "Software Engineer (Job 45301)", where: "Kochi · hybrid", exp: "2024 pass-outs only · BTech in CS / IT · 80%+ marks", posted: "24 Nov", lastDate: "8 Feb 2027", status: "confirmed", note: "Strong Angular and TypeScript basics. Checked 21 Dec 2026.", url: "https://egay.fa.us6.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_4001/job/45301", via: "NOV careers (oraclecloud.com)"},
  {company: "Amazon", role: "SDE I Intern, University Talent Acquisition (Job ID 10627794)", where: "Bengaluru · Hyderabad · New Delhi · Pune · Chennai", exp: "Graduating in 2028 · enrolled in a Bachelor's or Master's in CS / CE or related", posted: "14 Dec", status: "confirmed", note: "Full-time, 24-26 weeks, starting July to December 2027. Needs a declaration of availability from your university. No last date on the page. Checked 19 Dec 2026.", url: "https://www.amazon.jobs/en/jobs/10627794/sde-i-intern-amazon-university-talent-acquisition", via: "amazon.jobs"},
  {company: "Academian", role: "Trainee Software Engineer", where: "Pune", exp: "Freshers, 0-1 year · BE / BTech / BCA / MCA in CS, IT or related", status: "confirmed", note: "Basics of Java, JavaScript or Python, plus HTML/CSS, SQL databases, REST APIs and Git. Internships or personal projects preferred. No last date on the page. Checked 19 Dec 2026.", url: "https://academian.keka.com/careers/jobdetails/174397", via: "academian.keka.com (official)"},
  {company: "Ingersoll Rand", role: "Cybersecurity Engineer (Req ID 21813)", where: "Bengaluru", exp: "0-3 years · BE / BTech in CS, IT, Electronics or equivalent", status: "confirmed", note: "Structured training for up to six months, then an assessment. Hands-on practice like TryHackMe is an added advantage. No last date on the page. Checked 19 Dec 2026.", url: "https://careers.irco.com/job/Bangalore-Cybersecurity-Engineer-KA-560-029/1456709800/", via: "careers.irco.com"},
  {company: "Google", role: "Customer and Partner Solutions Engineering Intern, Summer 2027", where: "Bengaluru", exp: "Students in their second-last year (BTech 3rd year, or 1st year of a 2-year Master's) · CS / Software / IS or related", status: "confirmed", note: "10-12 weeks between May and August 2027. Coding in Java, C/C++ or Python; SQL and frontend preferred. No last date on the page. Checked 17 Dec 2026.", url: "https://www.google.com/about/careers/applications/jobs/results/139460656104383174-customer-and-partner-solutions-engineering-intern/", via: "google.com/about/careers"},
  {company: "Qualcomm", role: "Associate Engineer - CAD AI/ML (Job ID 3097154)", where: "Bengaluru", exp: "0-1 year · Bachelor's in CS / IT / AI / ML or related", status: "confirmed", note: "Strong Python, DSA, OOP, ML basics, SQL and Linux. No last date on the page. Checked 17 Dec 2026.", url: "https://careers.qualcomm.com/careers/job/446721332822", via: "careers.qualcomm.com"},
  {company: "Siemens", role: "Jr Application Services Engineer (Job ID 532359)", where: "Bengaluru · office", exp: "Graduate, up to 1 year", posted: "16 Dec", status: "confirmed", note: "Finance automation role: basic Java, Python and JavaScript, plus basic accounting and the Redwood tool. Read the full list before applying. Checked 17 Dec 2026.", url: "https://jobs.siemens.com/en_US/externaljobs/JobDetail/532359", via: "jobs.siemens.com"},
  {company: "Bank of America", role: "Software Engineer (Job ID 26045561)", where: "Mumbai · Gurugram · Hyderabad", exp: "Final year students, Class of 2027 only · BTech / B.E / M.Tech / M.E · freshers only", posted: "12 Dec", status: "confirmed", note: "CGPA 60% (6/10) or above, no pending backlogs. Checked 14 Dec 2026.", url: "https://careers.bankofamerica.com/en-us/job-detail/26045561/software-engineer-multiple-locations", via: "careers.bankofamerica.com"},
  {company: "Citi", role: "Application Development Programmer Analyst (Python Applications)", where: "Pune · Chennai · hybrid", exp: "0-2 years · Bachelor's in CS / Data Science / Engineering or related", posted: "10 Dec", status: "confirmed", note: "Python with NumPy / Pandas; GenAI or LLM project exposure preferred. Checked 14 Dec 2026.", url: "https://jobs.citi.com/job/-/-/287/104434843040", via: "jobs.citi.com"},
  {company: "HCLTech", role: "Analyst - Generative AI (Job ID 167242)", where: "Noida · Hyderabad · Chennai · Bangalore · Pune", exp: "Engineering degree, 0-3 years (fresh graduates included)", status: "confirmed", note: "Needs Python and AI/ML or LLM project work. Page heading says Analyst (Support & Operations). Checked 14 Dec 2026.", url: "https://careers.hcltech.com/job/Analyst-%28Support-%26-Operations%29/167242-en_US", via: "careers.hcltech.com"},
  {company: "Deloitte", role: "Analyst - Applied AI and Data Analytics (62234644)", where: "Mumbai", exp: "0-2 years of internship, academic-project or work experience", status: "confirmed", note: "Python, SQL, ML; at least one ML or AI analytics project. Checked 14 Dec 2026.", url: "https://southasiacareers.deloitte.com/job/Mumbai-Analyst-Data-Analytics-Mumbai-Engineering-Data-Modernization-&-Migration/62234644/", via: "southasiacareers.deloitte.com"},
  {company: "Microsoft", role: "Software Engineer Apprenticeship", where: "India · multiple locations · on-site", exp: "2026 graduates · Bachelor's in CS / Engineering", posted: "23 Nov", note: "No active backlogs, and no full-time job before applying. Open until filled.", url: "https://apply.careers.microsoft.com/careers/job/1970393557022190", via: "careers.microsoft.com"},
  {company: "Stripe", role: "Software Engineer, New Grad", where: "Bengaluru", exp: "CS degree by summer 2027 · max 18 months experience", posted: "28 Oct", note: "Internships do not count towards the 18 months.", url: "https://stripe.com/careers/listing/software-engineer-new-grad/8130876", via: "stripe.com"},
  {company: "Target", role: "Apprentice - Technology", where: "Bengaluru", exp: "Engineering students · CS / IT / circuit branches", posted: "7 Dec", note: "No active backlogs.", url: "https://target.wd5.myworkdayjobs.com/en-US/targetcareers/job/L4-Manyata-Embassy-Business-Park-Racenahali--Nagawara-Villages-Outer-Ring-Rd-Bangalore-540065/Apprentice---Technology_R0000483032-1", via: "Target careers"},
  {company: "P&G", role: "Data Engineer", where: "Mumbai", exp: "Fresh graduates · Python + SQL basics", posted: "1 Dec", note: "Spark, Databricks and Azure are a plus, not required.", url: "https://www.pgcareers.com/global/en/job/R000163861/Data-Engineer", via: "pgcareers.com"},
  {company: "Qualys", role: "Software Engineer (C/C++)", where: "Pune", exp: "0–4 yrs · BE/BTech/ME/MTech/MCA", posted: "7 Dec", url: "https://qualys.wd5.myworkdayjobs.com/Careers/job/Pune/Software-Engineer_R0004976", via: "Qualys careers"},
  {company: "Uber", role: "Applications Developer I", where: "Bengaluru", exp: "Years not stated · strong Python or similar", posted: "7 Dec", url: "https://jobs.uber.com/en/jobs/303669/", via: "jobs.uber.com"},
  {company: "Cashfree", role: "Software Development Engineer Infra 1", where: "Bengaluru", exp: "0–1 yrs · Kubernetes, Terraform, cloud", posted: "7 Dec", url: "https://careers.kula.ai/cashfree/57464-software-development-engineer-infra-1", via: "careers.kula.ai (official)"},
  {company: "PhonePe", role: "Platform Engineer 1 (infra support)", where: "Bengaluru", exp: "0–2 yrs · any graduate", posted: "Dec", url: "https://jobs.smartrecruiters.com/PHONEPELIMITED/1000000000006627-platform-engineer-1", via: "PhonePe careers"},
  {company: "Siemens", role: "Software Engineer (EDA, C++)", where: "Chennai", exp: "0–2 yrs · circuits + electromagnetics basics", posted: "7 Dec", url: "https://jobs.siemens.com/en_US/externaljobs/JobDetail/524127", via: "jobs.siemens.com"},
  {company: "Cisco", role: "Software Engineer (full time, India Engineering)", where: "Bengaluru", exp: "Bachelor's + 0 yrs", posted: "10 Sep", note: "Always-open listing.", url: "https://careers.cisco.com/global/en/job/2015359/Software-Engineer-Evergreen-Full-Time-India-Engineering-UHR", via: "careers.cisco.com"},
  {company: "Akamai", role: "Software Engineer (Python, web)", where: "India · Remote", exp: "0–2 yrs · CS degree", posted: "28 Nov", url: "https://fa-extu-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/4658", via: "Akamai careers"},
  {company: "Wadhwani AI", role: "Associate Full Stack Engineer", where: "Remote (New Delhi)", exp: "0–3 yrs, or a strong portfolio", posted: "28 Nov", note: "Projects you built and shipped count. Internships and open source count.", url: "https://careers.kula.ai/wadhwani-ai/69249-associate-full-stack-engineer", via: "careers.kula.ai (official)"},
  {company: "Delta Air Lines", role: "Associate Software Developer (Delta Tech Hub)", where: "Bengaluru", exp: "0–2 yrs · internships count", posted: "22 Nov", url: "https://dth.avature.net/en_US/careers/JobDetail?jobId=27802", via: "Delta careers"},
  {company: "Wipro", role: "TURBO (entry-level developer)", where: "Bengaluru", exp: "Entry level", posted: "23 Nov", url: "https://careers.wipro.com/job/TURBO/201897-en_US/", via: "careers.wipro.com"},
  {company: "Rubrik", role: "Software Engineer (UI) - Winter Intern", where: "Bengaluru", exp: "Students", posted: "26 Nov", url: "https://www.rubrik.com/company/careers/departments/job.8413157?gh_jid=8413157", via: "rubrik.com"},
  {company: "Cisco", role: "Software Engineer (C/C++, routing)", where: "Bengaluru", exp: "0–3 yrs", posted: "27 Nov", url: "https://www.naukri.com/job-listings-software-engineer-cisco-bengaluru-0-to-3-years-271126502857", via: "naukri.com"},
  {company: "Cognizant", role: "Artificial Intelligence Engineer", where: "Hyderabad", exp: "0 yrs", posted: "18 Nov", url: "https://www.naukri.com/job-listings-artificial-intelligence-engineer-cognizant-hyderabad-0-to-0-years-171126019969", via: "naukri.com"},
  {company: "Compleren AI Labs", role: "Artificial Intelligence Engineer", where: "Bengaluru (Whitefield)", exp: "0–6 yrs", pay: "₹12–14.4 LPA", posted: "21 Nov", url: "https://www.naukri.com/job-listings-artificial-intelligence-engineer-compleren-ai-labs-bengaluru-0-to-6-years-131126032572", via: "naukri.com"},
];

// Experienced (2+ yrs). Amazon links are amazon.jobs (official).
export const EXPERIENCED: Job[] = [
  {company: "IBM", role: "Application Developer - Cloud FullStack", where: "Chennai", exp: "3–5 yrs · Bachelor's", posted: "28 Nov", url: "https://careers.ibm.com/en_US/careers/JobDetail?jobId=146884", via: "careers.ibm.com"},
  {company: "Amazon", role: "SDE, Vendor Experience", where: "Bengaluru", exp: "3+ yrs", posted: "8 Dec", url: "https://www.amazon.jobs/en/jobs/10622990/software-development-engineer-vendor-experience", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, Device OS", where: "Bengaluru", exp: "3+ yrs", posted: "8 Dec", url: "https://www.amazon.jobs/en/jobs/10622919/software-development-engineer-device-os", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, Seller and AM GenAI Tools", where: "Hyderabad", exp: "3+ yrs", posted: "8 Dec", url: "https://www.amazon.jobs/en/jobs/10622890/software-development-engineer-seller-and-am-genai-tools", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Prime Benefits", where: "Bengaluru", exp: "3+ yrs", posted: "8 Dec", url: "https://www.amazon.jobs/en/jobs/10615106/software-development-engineer-ii-prime-benefits", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Amazon Business", where: "Hyderabad", exp: "3+ yrs", posted: "4 Dec", url: "https://www.amazon.jobs/en/jobs/10620731/software-development-engineer-ii-amazon-business", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer II", where: "Chennai", exp: "3+ yrs", posted: "30 Nov", url: "https://www.amazon.jobs/en/jobs/10614382/software-development-engineer-ii", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Amazon International Seller Services", where: "Hyderabad", exp: "3+ yrs", posted: "30 Nov", url: "https://www.amazon.jobs/en/jobs/10616301/software-dev-engineer-ii-amazon-international-seller-services", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, Finance Technology", where: "Hyderabad", exp: "3+ yrs", posted: "27 Nov", url: "https://www.amazon.jobs/en/jobs/10615646/software-development-engineer-finance-technology", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Prime Video Sports", where: "Bengaluru", exp: "4+ yrs", posted: "27 Nov", url: "https://www.amazon.jobs/en/jobs/10607560/software-development-engineer-ii-prime-video-sports", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer II", where: "Bengaluru", exp: "3+ yrs", posted: "24 Nov", url: "https://www.amazon.jobs/en/jobs/10613545/software-development-engineer-ii", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II (Android/iOS), Last Mile Platform Services", where: "Gurugram", exp: "3+ yrs", posted: "24 Nov", url: "https://www.amazon.jobs/en/jobs/10612630/software-development-engineer-ii-android-ios-last-mile-platform-services-sde", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, PaySec StoreSec", where: "Bengaluru", exp: "3+ yrs", posted: "23 Nov", url: "https://www.amazon.jobs/en/jobs/10610382/software-development-engineer-paysec-storesec", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer", where: "Hyderabad", exp: "3+ yrs", posted: "20 Nov", url: "https://www.amazon.jobs/en/jobs/10610616/software-development-engineer", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, AWS IoT Fleet Management", where: "Bengaluru", exp: "2+ yrs", posted: "19 Nov", url: "https://www.amazon.jobs/en/jobs/10608894/sde-ii-aws-iot-fleet-management", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Edge Intelli", where: "Bengaluru", exp: "3+ yrs", posted: "18 Nov", url: "https://www.amazon.jobs/en/jobs/10607819/software-development-engineer-ii-edge-intelli", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer, ASA", where: "Bengaluru", exp: "3+ yrs", posted: "18 Nov", url: "https://www.amazon.jobs/en/jobs/10606051/software-development-engineer-asa", via: "amazon.jobs"},
  {company: "Cisco", role: "Software Engineer", where: "Bengaluru", exp: "3–8 yrs", posted: "22 Nov", url: "https://www.naukri.com/job-listings-software-engineer-cisco-bengaluru-3-to-8-years-211126504692", via: "naukri.com"},
  {company: "Infosys", role: "Generative AI Engineer", where: "Pune · Chennai · Bengaluru (hybrid)", exp: "2–5 yrs", posted: "19 Nov", url: "https://www.naukri.com/job-listings-generative-ai-engineer-infosys-pune-chennai-bengaluru-2-to-5-years-221026035352", via: "naukri.com"},
  {company: "Capgemini", role: "Vertex AI Engineer", where: "Gurugram", exp: "2–5 yrs", posted: "21 Nov", url: "https://www.naukri.com/job-listings-vertex-ai-engineer-capgemini-technology-services-india-limited-gurugram-2-to-5-years-261026921797", via: "naukri.com"},
  {company: "Accenture", role: "Custom Software Engineer", where: "Pune", exp: "3–8 yrs", posted: "21 Nov", url: "https://www.naukri.com/job-listings-custom-software-engineer-accenture-solutions-pvt-ltd-pune-3-to-8-years-201126917154", via: "naukri.com"},
  {company: "EaseMyTrip", role: "Generative AI Engineer", where: "Gurugram", exp: "1–4 yrs", pay: "₹8–18 LPA", posted: "21 Nov", url: "https://www.naukri.com/job-listings-generative-ai-engineer-easemytrip-com-gurugram-1-to-4-years-120525010837", via: "naukri.com"},
  {company: "Bajaj Finance", role: "Software Engineer", where: "Pune", exp: "2–5 yrs", posted: "20 Nov", url: "https://www.naukri.com/job-listings-software-engineer-bajaj-finance-limited-pune-2-to-5-years-191126929960", via: "naukri.com"},
];

// Official career search pages (always fresh)
export const CAREER_PAGES: {name: string; url: string; via: string}[] = [
  {name: "Amazon · SDE roles in India", url: "https://www.amazon.jobs/en/search?base_query=software+development+engineer&loc_query=India", via: "amazon.jobs"},
  {name: "Microsoft · Software Engineer, India", url: "https://jobs.careers.microsoft.com/global/en/search?q=software%20engineer&lc=India", via: "careers.microsoft.com"},
  {name: "Google · Software Engineer, India", url: "https://www.google.com/about/careers/applications/jobs/results/?location=India&q=software%20engineer", via: "google.com/about/careers"},
  {name: "Qualcomm · India", url: "https://careers.qualcomm.com/careers?location=India", via: "careers.qualcomm.com"},
  {name: "Barclays · India", url: "https://search.jobs.barclays/search-jobs/India", via: "search.jobs.barclays"},
];

// One-tap searches (filters already set) so the list never goes stale
export const SEARCHES: {name: string; url: string; via: string}[] = [
  {name: "Software Engineer · fresher · last 7 days", url: "https://www.naukri.com/software-engineer-jobs?experience=0&jobAge=7", via: "naukri.com"},
  {name: "AI Engineer · fresher · last 7 days", url: "https://www.naukri.com/ai-engineer-jobs?experience=0&jobAge=7", via: "naukri.com"},
  {name: "Software Engineer · fresher · 15–25 lakh", url: "https://www.naukri.com/software-engineer-jobs?experience=0&ctcFilter=15to25", via: "naukri.com"},
  {name: "AI Engineer · 3 yrs · last 3 days", url: "https://www.naukri.com/ai-engineer-jobs?experience=3&jobAge=3", via: "naukri.com"},
  {name: "Generative AI · 3 yrs", url: "https://www.naukri.com/generative-ai-jobs?experience=3", via: "naukri.com"},
  {name: "LinkedIn · Software Engineer · entry level · past week", url: "https://www.linkedin.com/jobs/search/?keywords=software%20engineer&location=India&f_E=1%2C2&f_TPR=r604800", via: "linkedin.com"},
];
