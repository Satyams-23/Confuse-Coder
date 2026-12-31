// IT job list for /r/jobs (Instagram "JOBS" DM link). JOB DROP series on @confuse__coder.dev.
// Rules: official link wherever possible, every entry has posted / last date / last checked.
// Remove an entry as soon as its link is dead. A passed lastDate moves to "Closed" by itself (isClosed). Update UPDATED on every change.

export const UPDATED = "31 Dec 2026";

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
    role: "Systems Engineer, 2027 batch registration",
    where: "India",
    exp: "2027 batch",
    status: "reported",
    note: "Campus registration form on Infosys's own survey site; opens with an email OTP. Tell your placement cell too. No last date shown. Checked 25 Dec 2026.",
    url: "https://surveys.infosysapps.com/r/a/SEcampusregistration2027batch",
    via: "surveys.infosysapps.com",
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
  {company: "IQVIA", role: "Software Development Engineer 1 (R1585063)", where: "Bengaluru", exp: "Typically no prior relevant experience · Bachelor's in CS or equivalent", posted: "29 Dec", lastDate: "7 Jan 2027", status: "confirmed", note: "Java, PHP, Ruby or Python, OOP, HTML, CSS and JavaScript. The page gives no salary. Checked 31 Dec 2026.", url: "https://iqvia.wd1.myworkdayjobs.com/en-GB/IQVIA/job/Bangalore-India/Software-Development-Engineer-1_R1585063", via: "iqvia.wd1.myworkdayjobs.com"},
  {company: "Rubrik", role: "Software Engineer (CPD), Winter Intern", where: "Bengaluru · on-site", exp: "2027 graduates · circuital branches only · CGPA 8 and above", status: "confirmed", note: "January to May 2027. Java, C/C++, Scala or Python. Checked 31 Dec 2026.", url: "https://www.rubrik.com/company/careers/departments/job.8166537?gh_jid=8166537", via: "rubrik.com"},
  {company: "Hevo Data", role: "SDE I, Backend", where: "Bengaluru · on-site", exp: "0-1 years, ideally with internships · B.Tech in CS or equivalent", status: "confirmed", note: "Java, TypeScript or Python, REST APIs, OOP and DSA. The page gives no salary. Checked 31 Dec 2026.", url: "https://jobs.lever.co/hevodata/6cbbe304-e065-4711-bf3e-756795d2bc2a", via: "jobs.lever.co"},
  {company: "InteligenAI", role: "AI Development Engineer", where: "Gurugram", exp: "Freshers · B.Tech 2025 or 2026 pass-out in CS, AI, IT or related", pay: "₹8-12 LPA fixed", status: "confirmed", note: "JEE Main CRL rank under 50,000 is required. Python, APIs and basic GenAI. Checked 30 Dec 2026.", url: "https://inteligenai.com/careers/#job/ai-development-engineer", via: "inteligenai.com"},
  {company: "KreditBee", role: "Nurture 2027, Software Engineering (6 months, paid)", where: "Bengaluru", exp: "Final year (B.Tech, B.E., M.Tech, MCA in CS/IT) · graduated in the last 12 months · or under 1 year of experience", status: "confirmed", note: "Paid all six months; the amount is in the offer letter. Full-time role if you meet the bar. No last date shown. Checked 30 Dec 2026.", url: "https://www.kreditbee.in/careers/nurture", via: "kreditbee.in"},
  {company: "CloudKaptan", role: "SDE Apprentice, 2027 batch", where: "Kolkata · work from office", exp: "B.Tech / MCA · CSE, IT, ECE · 60% in Class 10 and 12, 7 CGPA, no active backlogs", pay: "₹25,000/month for 6 months, then ₹6 LPA", status: "confirmed", note: "No bond. The title says 2027 batch but one line says 2026 pass-out, so confirm your batch before applying. Checked 30 Dec 2026.", url: "https://cloudkaptan.keka.com/careers/jobdetails/151225", via: "cloudkaptan.keka.com"},
  {company: "GrapeCity India", role: "Trainee / Associate Software Engineer", where: "Noida · on-site", exp: "Fresher · degree in CS or IT · internship or personal project", status: "confirmed", note: "C# or JavaScript. Checked 30 Dec 2026.", url: "https://www.grapecity.global/careers/trainee-associate-software-engineer/", via: "grapecity.global"},
  {company: "ION Group", role: "Software Developer, 2027 Leadership Development Program", where: "Noida / Mumbai / Pune / Hyderabad / Gurugram · on-site", exp: "Graduate programme; the page gives no years line", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://jobs.lever.co/ion/6f66cbb4-c882-4234-b84e-68baea56e1ea", via: "jobs.lever.co (official)"},
  {company: "Equifax", role: "Software Engineer I (J00180778)", where: "Trivandrum", exp: "6+ months of Java and 6+ months of cloud (GCP, AWS or Azure)", posted: "29 Dec", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://careers.equifax.com/en/jobs/j00180778/software-engineer-i/", via: "careers.equifax.com"},
  {company: "Video SDK", role: "AI Agent & Automation Engineer (Intern / Fresher)", where: "Surat · on-site", exp: "Fresher to 1 year", posted: "28 Dec", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://zujonow.zohorecruit.in/jobs/Careers/38549000011427001/AI-Agent-Automation-Engineer-Intern-Fresher", via: "zohorecruit.in (official)"},
  {company: "Accenture", role: "Web Developer New Associate (AIOC-S01674390)", where: "Mumbai", exp: "0-1 years · any graduation", status: "confirmed", note: "Web pages in Adobe Experience Manager. Checked 30 Dec 2026.", url: "https://www.accenture.com/in-en/careers/jobdetails?id=AIOC-S01674390_en", via: "accenture.com"},
  {company: "Kaiser Permanente", role: "Associate IT Engineer, Applications (2711)", where: "Pune", exp: "Bachelor's in CS or related, or 2 years of software experience", posted: "8 Dec", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://iazmqy.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2/job/2711", via: "Kaiser Permanente careers"},
  {company: "AvenuesAI (ResAvenue)", role: "Jr. Software Testing Engineer", where: "Pune", exp: "0-2 years", status: "confirmed", note: "Testing role. The page gives very little detail. Checked 30 Dec 2026.", url: "https://avenuesai.keka.com/careers/jobdetails/173699", via: "avenuesai.keka.com"},
  {company: "Techfaya Innovations", role: "Junior QA Engineer", where: "Thiruvananthapuram", exp: "Graduates · CS, engineering or related degree", status: "confirmed", note: "Testing role. Checked 30 Dec 2026.", url: "https://jobs.smartrecruiters.com/TechfayaInnovationsPvtLtd/744000168461149", via: "jobs.smartrecruiters.com (official)"},
  {company: "Qualcomm", role: "2027 Campus Hire, Engineer SW (Job ID 3094022)", where: "Hyderabad / Bengaluru / Chennai / Noida", exp: "2027 campus hire · Bachelor's in engineering, information systems, CS or related", posted: "16 Jul", status: "confirmed", note: "C/C++, OS concepts and data structures. No last date shown. Checked 27 Dec 2026.", url: "https://careers.qualcomm.com/careers/job/446719783573", via: "careers.qualcomm.com"},
  {company: "Qualcomm", role: "Associate Agentic Application Developer (Job ID 3099872)", where: "Bengaluru", exp: "0-2 years, including internship or academic work on ML or LLM systems · Bachelor's in CS, engineering or related", posted: "24 Nov", status: "confirmed", note: "Python and pytest, LangChain or LangGraph, basic vector databases, Git. Checked 27 Dec 2026.", url: "https://careers.qualcomm.com/careers/job/446722449458", via: "careers.qualcomm.com"},
  {company: "HCLTech", role: "AMP fresher hiring (Ascend, Momentum, Polaris)", where: "India", exp: "Fresh engineering graduates, any branch · on-campus or off-campus · 70% in Class 10, Class 12 and graduation", pay: "₹4.5 LPA; top 10% can move to ₹6 or ₹10 LPA", status: "confirmed", note: "Lucknow, Nagpur, Vijayawada and Madurai: 65% and ₹3.75 LPA. The page gives no batch year and no last date. Checked 27 Dec 2026.", url: "https://www.hcltech.com/careers/campus-hiring", via: "hcltech.com"},
  {company: "Cisco", role: "Software Engineer (004), Webex Developer Platform (2034667)", where: "Bengaluru · hybrid", exp: "No prior professional experience required · Bachelor's degree", status: "confirmed", note: "Backend code in Java, Python or Node.js, shown through coursework or projects; unit tests; be able to explain a backend feature. The page says Cisco replies after the holidays, from 4 January. Checked 25 Dec 2026.", url: "https://careers.cisco.com/global/en/job/CISCISGLOBAL2034667EXTERNALENGLOBAL/Software-Engineer-004", via: "careers.cisco.com"},
  {company: "Amazon", role: "System Development Engineer I, Kindle Ingestion eXperience (10637187)", where: "Bengaluru", exp: "New-graduate-level coding skills · Bachelor's in CS, engineering or related, or equivalent experience", posted: "24 Dec", status: "confirmed", note: "One language such as Java, Python, Go, JavaScript or Ruby, plus Shell or Python scripting and Linux and networking basics. Checked 25 Dec 2026.", url: "https://www.amazon.jobs/en/jobs/10637187", via: "amazon.jobs"},
  {company: "Apple", role: "Technical Analyst - ETS (200702178-0321)", where: "Bengaluru", exp: "0-2 years in a technical support, business analysis or data analyst role", posted: "25 Dec", status: "confirmed", note: "Support and data role, not a developer role. Good SQL, Excel reports, clear communication. Checked 25 Dec 2026.", url: "https://jobs.apple.com/en-us/details/200702178-0321/technical-analyst-ets", via: "jobs.apple.com"},
  {company: "FlexTrade", role: "Associate Software Engineer", where: "Pune", exp: "0-2 years · fresh graduates with strong coding skills encouraged to apply · Bachelor's in CS, IT or related", status: "confirmed", note: "Checked 25 Dec 2026.", url: "https://careers.flextrade.com/o/associate-software-engineer-2", via: "careers.flextrade.com"},
  {company: "Reliance Jio", role: "Software Development Engineer I (87998646)", where: "Mumbai", exp: "0-3 years · BTech / BE (CS, IT, ECE preferable)", posted: "22 Dec", status: "confirmed", note: "Git, databases and SQL, basics of testing. HTML, CSS and JavaScript are a plus. Checked 24 Dec 2026.", url: "https://careers.jio.com/frmjobdescription.aspx?JBTITLE=sGslgdlpjIkipAB5vY0i/g==&jbID=DjyOfoOPOT/v42X9En7g3w==&funcCode=am1AraTXtX4/W/EJK6dzzw==", via: "careers.jio.com"},
  {company: "Byteridge", role: "Software Development Engineer - Freshers (BSPL-21577)", where: "Hyderabad · hybrid", exp: "2026 batch freshers only · BTech in CS, IT, ECE, EEE or a stream with CS subjects", lastDate: "28 Feb 2027", status: "confirmed", note: "DSA and OOP, SQL, Git, REST APIs, debugging, plus any one stack. The page says you don't need to know everything in the JD. Checked 24 Dec 2026.", url: "https://byteridge.turbohire.co/job/publicjobs/OMaaK6bKJGP76%2FRu1HsCq1bYjMQtZbC_UXSY5vRGUR_d7FaGcxUFdt9u7YSA42RX", via: "byteridge.turbohire.co (official)"},
  {company: "Greendzine Technologies", role: "Software Engineer, Product Development Trainee Program", where: "Bengaluru", exp: "Freshers, 0-1 year · Bachelor's or Master's in CS, IT, AI/ML, ECE or related · 7.0 CGPA", pay: "₹25,000/month fixed + ₹5,000 incentives, ₹30,000 + ₹10,000 after 3 months (Bachelor's)", posted: "21 Dec", lastDate: "28 Feb 2027", status: "confirmed", note: "2 positions. Trainee program, full-time offer depends on the evaluation. Checked 24 Dec 2026.", url: "https://careers.greendzine.in/jobs/Careers/395901000025861030/Software-Engineer---Product-development-Trainee-Program-PTP-", via: "careers.greendzine.in"},
  {company: "Brillio", role: "Associate Data Engineer (R01575048)", where: "Bengaluru", exp: "Entry level, up to 2 years in data engineering, software or AI/ML", status: "confirmed", note: "Asks for hands-on exposure to Snowflake, plus SQL and ETL basics. Checked 24 Dec 2026.", url: "https://jobs.lever.co/brillio-2/bf650bfa-58d1-42f2-b7b6-256edbd9e295/", via: "jobs.lever.co (official)"},
  {company: "Larsen & Toubro", role: "GenAI Trainee (LNT/GT/1820559)", where: "Powai, Mumbai", exp: "0-2 years · BTech", posted: "13 Aug", lastDate: "9 Feb 2027", status: "confirmed", note: "Machine learning, LLM apps, prompt work and RAG, in an assisting role. Checked 24 Dec 2026.", url: "https://larsentoubrocareers.peoplestrong.com/job/detail/LNT_GT_1820559", via: "L&T careers (peoplestrong.com)"},
  {company: "Oracle", role: "Software Developer Engineer (Job 352946)", where: "Bengaluru", exp: "0 to 2+ years", status: "confirmed", note: "Work on distributed systems with guidance from senior engineers. Checked 22 Dec 2026.", url: "https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/jobsearch/job/352946/", via: "Oracle Careers (oraclecloud.com)"},
  {company: "American Express", role: "Apprentice, 12-month paid software apprenticeship (26016647)", where: "Bengaluru · hybrid", exp: "Graduates · Bachelor's or Master's in CS, IT or other technical discipline", status: "confirmed", note: "Coding in Java, JavaScript, .NET or Python in an agile team. The page gives no batch year. Checked 22 Dec 2026.", url: "https://egug.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/26016647", via: "American Express careers"},
  {company: "Oracle", role: "Application Software Engineer 1 (Job 354416)", where: "India", exp: "0 to 2+ years", status: "confirmed", note: "Small code changes, debugging and API issues, with direct supervision. Checked 22 Dec 2026.", url: "https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/jobsearch/job/354416", via: "Oracle careers"},
  {company: "Gartner", role: "Associate Forward Deployed Data Scientist (116937)", where: "Gurugram", exp: "Early career, less than 2 years in data science, applied ML or AI engineering", posted: "16 Dec", status: "confirmed", note: "A Master's or PhD is strongly preferred. Checked 22 Dec 2026.", url: "https://gartner.wd5.myworkdayjobs.com/EXT/job/Gurgaon/Associate-Forward-Deployed-Data-Scientist_116937-1", via: "Gartner careers"},
  {company: "Eurofins", role: "Associate Information Security Analyst", where: "Bengaluru", exp: "0-2 years of experience or education in cybersecurity, IT risk or compliance", status: "confirmed", note: "Academic projects and certifications help. Checked 22 Dec 2026.", url: "https://jobs.smartrecruiters.com/Eurofins/744000167155999-associate-information-security-analyst", via: "jobs.smartrecruiters.com (official)"},
  {company: "Nokia", role: "Applied R&D Engineer SW (42764)", where: "Bengaluru · hybrid", exp: "Up to 3 years · Bachelor's or Master's in CS or related", posted: "18 Dec", status: "confirmed", note: "Java, Spring Boot and REST APIs. The page also labels it Experienced, so read it before applying. Checked 22 Dec 2026.", url: "https://fa-evmr-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/42764", via: "Nokia careers"},
  {company: "Cashfree Payments", role: "Technical Solution Engineer 1", where: "Bengaluru · on-site", exp: "0-1 years", status: "confirmed", note: "Java, Unix/Linux, and SQL queries for debugging. Checked 21 Dec 2026.", url: "https://careers.kula.ai/cashfree/70889-technical-solution-engineer-1", via: "careers.kula.ai (official)"},
  {company: "10decoders", role: "Full Stack Developer (Fresher)", where: "Madurai · work from office", exp: "0-1 year · final-year students or 2025/2026 graduates · BE / BTech / MCA / BCA / BSc in CS, IT or related", status: "confirmed", note: "Any one backend (Node.js / Java / Python / .NET), SQL or MongoDB, and a portfolio / GitHub link. Checked 21 Dec 2026.", url: "https://10decoders.keka.com/careers/jobdetails/149847", via: "10decoders.keka.com"},
  {company: "Red Hat", role: "Apprentice - Associate Data Scientist, AI & Data (R-061138)", where: "Pune · on-site", exp: "2026 batch · BE / BTech in CS, IT, AI, data science or related · no prior job (no PF / UAN)", posted: "16 Dec", status: "confirmed", note: "6-month apprenticeship that may convert to full time. Checked 21 Dec 2026.", url: "https://redhat.wd5.myworkdayjobs.com/en-US/jobs/job/Pune---Tower-6/Apprentice---Associate-Data-Scientist--AI---Data-_R-061138", via: "redhat.wd5.myworkdayjobs.com"},
  {company: "NOV Digital Technologies", role: "Software Engineer (Job 45301)", where: "Kochi · hybrid", exp: "2024 pass-outs only · BTech in CS / IT · 80%+ marks", posted: "24 Nov", lastDate: "8 Feb 2027", status: "confirmed", note: "Strong Angular and TypeScript basics. Checked 21 Dec 2026.", url: "https://egay.fa.us6.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_4001/job/45301", via: "NOV careers (oraclecloud.com)"},
  {company: "Amazon", role: "SDE I Intern, University Talent Acquisition (Job ID 10627794)", where: "Bengaluru · Hyderabad · New Delhi · Pune · Chennai", exp: "Graduating in 2028 · enrolled in a Bachelor's or Master's in CS / CE or related", posted: "14 Dec", status: "confirmed", note: "Full-time, 24-26 weeks, starting July to December 2027. Needs a declaration of availability from your university. No last date on the page. Checked 19 Dec 2026.", url: "https://www.amazon.jobs/en/jobs/10627794/sde-i-intern-amazon-university-talent-acquisition", via: "amazon.jobs"},
  {company: "Academian", role: "Trainee Software Engineer", where: "Pune", exp: "Freshers, 0-1 year · BE / BTech / BCA / MCA in CS, IT or related", status: "confirmed", note: "Basics of Java, JavaScript or Python, plus HTML/CSS, SQL databases, REST APIs and Git. Internships or personal projects preferred. No last date on the page. Checked 19 Dec 2026.", url: "https://academian.keka.com/careers/jobdetails/174397", via: "academian.keka.com (official)"},
  {company: "Microsoft", role: "Software Engineer Apprenticeship", where: "India · multiple locations · on-site", exp: "2026 graduates · Bachelor's in CS / Engineering", posted: "23 Nov", note: "No active backlogs, and no full-time job before applying. Open until filled.", url: "https://apply.careers.microsoft.com/careers/job/1970393557022190", via: "careers.microsoft.com"},
  {company: "Target", role: "Apprentice - Technology", where: "Bengaluru", exp: "Engineering students · CS / IT / circuit branches", posted: "7 Dec", note: "No active backlogs.", url: "https://target.wd5.myworkdayjobs.com/en-US/targetcareers/job/L4-Manyata-Embassy-Business-Park-Racenahali--Nagawara-Villages-Outer-Ring-Rd-Bangalore-540065/Apprentice---Technology_R0000483032-1", via: "Target careers"},
  {company: "P&G", role: "Data Engineer", where: "Mumbai", exp: "Fresh graduates · Python + SQL basics", posted: "1 Dec", note: "Spark, Databricks and Azure are a plus, not required.", url: "https://www.pgcareers.com/global/en/job/R000163861/Data-Engineer", via: "pgcareers.com"},
  {company: "Cashfree", role: "Software Development Engineer Infra 1", where: "Bengaluru", exp: "0–1 yrs · Kubernetes, Terraform, cloud", posted: "7 Dec", url: "https://careers.kula.ai/cashfree/57464-software-development-engineer-infra-1", via: "careers.kula.ai (official)"},
  {company: "Cisco", role: "Software Engineer (full time, India Engineering)", where: "Bengaluru", exp: "Bachelor's + 0 yrs", posted: "10 Sep", note: "Always-open listing.", url: "https://careers.cisco.com/global/en/job/2015359/Software-Engineer-Evergreen-Full-Time-India-Engineering-UHR", via: "careers.cisco.com"},
  {company: "Wadhwani AI", role: "Associate Full Stack Engineer", where: "Remote (New Delhi)", exp: "0–3 yrs, or a strong portfolio", posted: "28 Nov", note: "Projects you built and shipped count. Internships and open source count.", url: "https://careers.kula.ai/wadhwani-ai/69249-associate-full-stack-engineer", via: "careers.kula.ai (official)"},
  {company: "Delta Air Lines", role: "Associate Software Developer (Delta Tech Hub)", where: "Bengaluru", exp: "0–2 yrs · internships count", posted: "22 Nov", url: "https://dth.avature.net/en_US/careers/JobDetail?jobId=27802", via: "Delta careers"},
];

// Experienced (2+ yrs). Amazon links are amazon.jobs (official).
export const EXPERIENCED: Job[] = [
  {company: "Optum (UnitedHealth Group)", role: "Data Engineering Analyst (2406502)", where: "Bengaluru", exp: "1+ years of SQL and Python", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://careers.unitedhealthgroup.com/job/-/-/34088/105147067744", via: "careers.unitedhealthgroup.com"},
  {company: "Benchmark Construction Technology", role: "Junior Software Engineer, Backend and Optimisation", where: "Remote (India)", exp: "1-2 years; internship, research or equivalent project experience counts", status: "confirmed", note: "Python, FastAPI and optimisation maths. Checked 30 Dec 2026.", url: "https://ats.rippling.com/en-GB/benchmark-construction-technology/jobs/3bdf1ad9-5dfb-4156-8873-2682ea823138", via: "ats.rippling.com (official)"},
  {company: "Amazon", role: "Business Intelligence Engineer (10636034)", where: "Bengaluru", exp: "2+ years of analysing data", status: "confirmed", note: "Checked 30 Dec 2026.", url: "https://atoz.amazon/en-us/jobs/job/10636034", via: "amazon.jobs"},
  {company: "Visa", role: "Data Engineer (REF087958W)", where: "Bengaluru", exp: "1-2 yrs · Java / Python / Go, Kafka, Flink, Hadoop", posted: "17 Dec", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://visa.wd5.myworkdayjobs.com/Visa/job/IN---Bengaluru-India/Data-Engineer--1---2-years-of-experience-in-Java---Python---Go--Kafka--Flink--Hadoop-_REF087958W", via: "Visa careers"},
  {company: "Oracle", role: "Core Infrastructure Engineer 2 (Job 354715)", where: "Bengaluru · Hyderabad", exp: "1+ yrs · Java backend / full stack", posted: "18 Dec", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/jobsearch/job/354715", via: "Oracle careers"},
  {company: "Phenom", role: "Product Development Engineer I, Fullstack (P-104905)", where: "Hyderabad", exp: "1+ yrs · Core Java, ReactJS", status: "confirmed", note: "The page says IIT, BITS and NIT graduates are preferred. Checked 22 Dec 2026.", url: "https://careers.phenom.com/global/en/job/P-104905/Product-Development-Engineer-I-Fullstack", via: "careers.phenom.com"},
  {company: "Glean", role: "Software Engineer - Support Tools", where: "Bengaluru", exp: "2+ yrs of coding and debugging in Java and Python", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://job-boards.greenhouse.io/gleanwork/jobs/4536272005", via: "job-boards.greenhouse.io (official)"},
  {company: "AppsForBharat", role: "SDET / QA Engineer (Automation)", where: "Bengaluru · on-site", exp: "2-4 yrs of QA experience", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://careers.kula.ai/appsforbharat/71132", via: "careers.kula.ai (official)"},
  {company: "Rackspace", role: "Azure Cloud Engineer I (R-24154)", where: "Gurugram", exp: "2-3 yrs · AD, Azure and Windows support", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://rackspace.wd1.myworkdayjobs.com/External/job/IND-Gurgaon/Azure-Cloud-Engineer-I_R-24154", via: "Rackspace careers"},
  {company: "NICE", role: "Business Applications Analyst (Salesforce Admin, CPQ)", where: "Pune", exp: "2+ yrs of Salesforce administration, including CPQ", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://job-boards.eu.greenhouse.io/nice/jobs/5074035101", via: "job-boards.eu.greenhouse.io (official)"},
  {company: "Micron", role: "Software Engineer - IT Enterprise Applications", where: "Hyderabad", exp: "3-5 yrs", status: "confirmed", note: "Checked 22 Dec 2026.", url: "https://careers.micron.com/careers/job/44911713", via: "careers.micron.com"},
  {company: "Amazon", role: "SDE, Vendor Experience", where: "Bengaluru", exp: "3+ yrs", posted: "8 Dec", url: "https://www.amazon.jobs/en/jobs/10622990/software-development-engineer-vendor-experience", via: "amazon.jobs"},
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
  {company: "Amazon", role: "SDE II, Edge Intelli", where: "Bengaluru", exp: "3+ yrs", posted: "18 Nov", url: "https://www.amazon.jobs/en/jobs/10607819/software-development-engineer-ii-edge-intelli", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer, ASA", where: "Bengaluru", exp: "3+ yrs", posted: "18 Nov", url: "https://www.amazon.jobs/en/jobs/10606051/software-development-engineer-asa", via: "amazon.jobs"},
  {company: "Cisco", role: "Software Engineer", where: "Bengaluru", exp: "3–8 yrs", posted: "22 Nov", url: "https://www.naukri.com/job-listings-software-engineer-cisco-bengaluru-3-to-8-years-211126504692", via: "naukri.com"},
  {company: "EaseMyTrip", role: "Generative AI Engineer", where: "Gurugram", exp: "1–4 yrs", pay: "₹8–18 LPA", posted: "21 Nov", url: "https://www.naukri.com/job-listings-generative-ai-engineer-easemytrip-com-gurugram-1-to-4-years-120525010837", via: "naukri.com"},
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
