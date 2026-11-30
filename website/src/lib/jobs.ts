// IT job list for /r/jobs (Instagram "JOBS" DM link). JOB DROP series on @confuse__coder.dev.
// Rules: official link wherever possible, every entry has posted / last date / last checked.
// Remove an entry as soon as its link is dead or its last date has passed. Update UPDATED on every change.

export const UPDATED = "30 Nov 2026";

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
  {company: "Akamai", role: "Software Engineer (Python, web)", where: "India · Remote", exp: "0–2 yrs · CS degree", posted: "28 Nov", url: "https://fa-extu-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/4658", via: "Akamai careers"},
  {company: "Wadhwani AI", role: "Associate Full Stack Engineer", where: "Remote (New Delhi)", exp: "0–3 yrs, or a strong portfolio", posted: "28 Nov", note: "Projects you built and shipped count. Internships and open source count.", url: "https://careers.kula.ai/wadhwani-ai/69249-associate-full-stack-engineer", via: "careers.kula.ai (official)"},
  {company: "Delta Air Lines", role: "Associate Software Developer (Delta Tech Hub)", where: "Bengaluru", exp: "0–2 yrs · internships count", posted: "22 Nov", url: "https://dth.avature.net/en_US/careers/JobDetail?jobId=27802", via: "Delta careers"},
  {company: "NTT Data", role: "Associate Software Development Engineer", where: "Hyderabad (hybrid)", exp: "Entry level · BE/BTech CS", posted: "Nov", url: "https://careers.nttdata.com/global/en/job/NTT1GLOBALR147641EXTERNALENGLOBAL/Associate-Software-Development-Engineer", via: "careers.nttdata.com"},
  {company: "Wipro", role: "TURBO (entry-level developer)", where: "Bengaluru", exp: "Entry level", posted: "23 Nov", url: "https://careers.wipro.com/job/TURBO/201897-en_US/", via: "careers.wipro.com"},
  {company: "IBM", role: "Application Developer - Cloud FullStack", where: "Chennai", exp: "Entry level · Bachelor's", posted: "28 Nov", url: "https://careers.ibm.com/en_US/careers/JobDetail?jobId=146884", via: "careers.ibm.com"},
  {company: "Fox", role: "Intern - Android Engineer", where: "Bengaluru (onsite)", exp: "Students · BE/BTech/ME CS", posted: "30 Nov", url: "https://www.foxcareers.com/Search/JobDetail/R50034390", via: "foxcareers.com"},
  {company: "Rubrik", role: "Software Engineer (UI) - Winter Intern", where: "Bengaluru", exp: "Students", posted: "26 Nov", url: "https://www.rubrik.com/company/careers/departments/job.8413157?gh_jid=8413157", via: "rubrik.com"},
  {company: "Cisco", role: "Software Engineer (C/C++, routing)", where: "Bengaluru", exp: "0–3 yrs", posted: "27 Nov", url: "https://www.naukri.com/job-listings-software-engineer-cisco-bengaluru-0-to-3-years-271126502857", via: "naukri.com"},
  {company: "Zycus", role: "Software Engineer - Graduates 2026", where: "Mumbai", exp: "2026 batch · BE/BTech", posted: "25 Nov", url: "https://www.naukri.com/job-listings-software-engineer-graduates-2026-zycus-infotech-pvt-ltd-mumbai-0-to-1-years-251126504131", via: "naukri.com"},
  {company: "Aon", role: "Associate Software Engineer", where: "Gurugram", exp: "0–1 yrs", posted: "25 Nov", url: "https://www.naukri.com/job-listings-associate-software-engineer-aon-gurugram-0-to-1-years-251126504599", via: "naukri.com"},
  {company: "Optum", role: "Software Engineer - Java Full Stack", where: "Hyderabad", exp: "0–3 yrs", posted: "26 Nov", url: "https://www.naukri.com/job-listings-software-engineer-java-full-stack-angular-kafka-ci-cd-optum-global-solutions-india-private-limited-hyderabad-0-to-3-years-261126939671", via: "naukri.com"},
  {company: "Barclays", role: "Software Engineer - AI", where: "Pune", exp: "0–7 yrs", posted: "26 Nov", url: "https://www.naukri.com/job-listings-software-engineer-ai-barclays-shared-services-pune-0-to-7-years-261126503928", via: "naukri.com"},
  {company: "Capgemini", role: "Software Engineer", where: "Pune", exp: "0–5 yrs", posted: "26 Nov", url: "https://www.naukri.com/job-listings-software-engineer-capgemini-technology-services-india-limited-pune-0-to-5-years-261126911538", via: "naukri.com"},
  {company: "Barclays", role: "Software Engineer - AI", where: "Pune", exp: "0–5 yrs", posted: "21 Nov", url: "https://www.naukri.com/job-listings-software-engineer-ai-barclays-shared-services-pune-0-to-5-years-201126500118", via: "naukri.com"},
  {company: "Qualcomm", role: "Software Engineer", where: "Hyderabad", exp: "0–1 yrs", pay: "₹15–25 LPA", posted: "~8 Nov", url: "https://www.naukri.com/job-listings-software-engineer-qualcomm-hyderabad-0-to-1-years-061026002836", via: "naukri.com"},
  {company: "Cognizant", role: "Artificial Intelligence Engineer", where: "Hyderabad", exp: "0 yrs", posted: "18 Nov", url: "https://www.naukri.com/job-listings-artificial-intelligence-engineer-cognizant-hyderabad-0-to-0-years-171126019969", via: "naukri.com"},
  {company: "Capgemini", role: "Software Engineer", where: "Bengaluru", exp: "0–5 yrs", posted: "19 Nov", url: "https://www.naukri.com/job-listings-software-engineer-capgemini-technology-services-india-limited-bengaluru-0-to-5-years-181126927080", via: "naukri.com"},
  {company: "Capgemini", role: "Software Engineer", where: "Hyderabad", exp: "0–5 yrs", posted: "19 Nov", url: "https://www.naukri.com/job-listings-software-engineer-capgemini-technology-services-india-limited-hyderabad-0-to-5-years-181126927679", via: "naukri.com"},
  {company: "Compleren AI Labs", role: "Artificial Intelligence Engineer", where: "Bengaluru (Whitefield)", exp: "0–6 yrs", pay: "₹12–14.4 LPA", posted: "21 Nov", url: "https://www.naukri.com/job-listings-artificial-intelligence-engineer-compleren-ai-labs-bengaluru-0-to-6-years-131126032572", via: "naukri.com"},
];

// Experienced (2+ yrs). Amazon links are amazon.jobs (official).
export const EXPERIENCED: Job[] = [
  {company: "Amazon", role: "Software Development Engineer II", where: "Chennai", exp: "3+ yrs", posted: "30 Nov", url: "https://www.amazon.jobs/en/jobs/10614382/software-development-engineer-ii", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Amazon International Seller Services", where: "Hyderabad", exp: "3+ yrs", posted: "30 Nov", url: "https://www.amazon.jobs/en/jobs/10616301/software-dev-engineer-ii-amazon-international-seller-services", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, Finance Technology", where: "Hyderabad", exp: "3+ yrs", posted: "27 Nov", url: "https://www.amazon.jobs/en/jobs/10615646/software-development-engineer-finance-technology", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Prime Video Sports", where: "Bengaluru", exp: "4+ yrs", posted: "27 Nov", url: "https://www.amazon.jobs/en/jobs/10607560/software-development-engineer-ii-prime-video-sports", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer", where: "Hyderabad", exp: "4+ yrs", posted: "25 Nov", url: "https://www.amazon.jobs/en/jobs/10613775/software-development-engineer", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer II", where: "Bengaluru", exp: "3+ yrs", posted: "24 Nov", url: "https://www.amazon.jobs/en/jobs/10613545/software-development-engineer-ii", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II (Android/iOS), Last Mile Platform Services", where: "Gurugram", exp: "3+ yrs", posted: "24 Nov", url: "https://www.amazon.jobs/en/jobs/10612630/software-development-engineer-ii-android-ios-last-mile-platform-services-sde", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE, PaySec StoreSec", where: "Bengaluru", exp: "3+ yrs", posted: "23 Nov", url: "https://www.amazon.jobs/en/jobs/10610382/software-development-engineer-paysec-storesec", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, Grocery In-store", where: "Bengaluru", exp: "3+ yrs", posted: "23 Nov", url: "https://www.amazon.jobs/en/jobs/10611480/software-development-engineer-ii-grocery-in-store", via: "amazon.jobs"},
  {company: "Amazon", role: "Software Development Engineer", where: "Hyderabad", exp: "3+ yrs", posted: "20 Nov", url: "https://www.amazon.jobs/en/jobs/10610616/software-development-engineer", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, AWS IoT Fleet Management", where: "Bengaluru", exp: "2+ yrs", posted: "19 Nov", url: "https://www.amazon.jobs/en/jobs/10608894/sde-ii-aws-iot-fleet-management", via: "amazon.jobs"},
  {company: "Amazon", role: "SDE II, FAI Asset Creation Technology", where: "Hyderabad", exp: "3+ yrs", posted: "19 Nov", url: "https://www.amazon.jobs/en/jobs/10609505/software-development-engineer-ii-fai-asset-creation-technology-fact", via: "amazon.jobs"},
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
