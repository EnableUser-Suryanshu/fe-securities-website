/**
 * Single source of truth for FE Securities business information.
 * Every value below is taken from the official website (https://www.fesecurities.in/).
 * Do not add services, figures or regulatory claims that are not published there.
 */

import { cmsSite } from "./cms-site";

export const ORIGINAL_SITE = "https://www.fesecurities.in";
/** FE Securities’ own documents, served from /public/documents (mirrors the old site’s /wp-content/uploads). */
export const DOCS = "/documents";
const WP = DOCS;

export const company = {
  name: "FE Securities Pvt. Ltd.",
  shortName: "FE Securities",
  legalName: "FE Securities Private Limited",
  tagline: "Financial Market Specialists",
  founded: 1995,
  city: "New Delhi",
  founders: ["Sh. Sanjay Kaul", "Sh. Ajai Bahadur"],
  description:
    "Established in 1995 in New Delhi, India by Sh. Sanjay Kaul and Sh. Ajai Bahadur, FE Securities Pvt. Ltd. is your one stop shop for financial guidance. We have 28 years of experience and a team that values you and your financial goals. We try and help you in the best way possible keeping your goals in mind.",
  quote: {
    text: "If you don’t find a way to make money while you sleep, you will work until you die.",
    author: "Warren Buffett",
  },
} as const;

/** “+91 88269 00414” however an Indian mobile number was typed; other numbers are kept as typed. */
function phoneNumber(input: string) {
  const d = input.replace(/\D/g, "");
  const ten = d.length === 12 && d.startsWith("91") ? d.slice(2) : d.length === 11 && d.startsWith("0") ? d.slice(1) : d;
  if (ten.length === 10 && /^[6-9]/.test(ten)) return { display: `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`, digits: ten, e164: `+91${ten}` };
  return { display: input.trim(), digits: d, e164: input.trim().startsWith("+") ? `+${d}` : d };
}

// Both numbers can be changed in the admin panel (Contact & escalation).
const mobile = phoneNumber(cmsSite.contact?.mobile ?? "+91 88269 00414");
// WhatsApp stays on the earlier mobile number (confirmed by the client, December 2026).
const whatsapp = phoneNumber(cmsSite.contact?.whatsapp ?? "+91 99103 34461");

export const contact = {
  address: {
    line1: "814, Arunachal Building",
    line2: "19 Barakhamba Road",
    city: "New Delhi",
    pin: "110001",
    full: "814, Arunachal Building, 19 Barakhamba Road, New Delhi – 110001",
  },
  mapsUrl: "https://maps.app.goo.gl/jgBvV32zJV5QKyNk8",
  mapsEmbed:
    "https://www.google.com/maps?q=Arunachal+Building,+19+Barakhamba+Road,+New+Delhi+110001&output=embed",
  landlines: ["011-23350670", "011-23350672", "011-23317382", "011-23317385"],
  landlineDisplay: "011-23350670 / 0672, 23317382 / 7385",
  mobile: mobile.display,
  /** Ten digits, for running text such as “011-23350670 / 8826900414”. */
  mobileDigits: mobile.digits,
  mobileHref: `tel:${mobile.e164}`,
  whatsapp: `https://api.whatsapp.com/send?phone=${whatsapp.e164.replace("+", "")}&text=hi`,
  whatsappDisplay: whatsapp.display,
  hours: "Mon – Fri, 9:00 AM – 6:00 PM",
  emails: {
    official: "fes@fesecurities.in",
    general: "info@fesecurities.in",
    complaints: [
      { label: "NSE related", email: "nsecomplaint@fesecurities.in" },
      { label: "BSE related", email: "bsecomplaint@fesecurities.in" },
      { label: "CDSL / DP related", email: "cdslcomplaint@fesecurities.in" },
    ],
    stopTrade: "stoptrade@fesecurities.in",
  },
} as const;

export const registrations = [
  { label: "Stock broker (NSE & BSE)", value: "INZ000240438" },
  { label: "Depository participant (CDSL)", value: "IN-DP-273-2016" },
  { label: "Portfolio manager", value: "INP000009269" },
  { label: "CDSL DP ID", value: "12046900" },
  { label: "CIN", value: "U74999DL1995PTC069239" },
  { label: "NSE Clearing No.", value: "M50463" },
  { label: "NSE TM No.", value: "07596" },
  { label: "BSE Clearing No.", value: "3057" },
] as const;

export const memberships = [
  { exchange: "NSE", segment: "Capital Market", date: "8 August 1995", year: 1995 },
  { exchange: "BSE", segment: "Capital Market", date: "22 September 2005", year: 2005 },
  { exchange: "NSE", segment: "F&O (SCM)", date: "29 March 2006", year: 2006 },
] as const;

export const keyPeople = [
  {
    name: "Sanjay Kaul",
    initials: "SK",
    role: "Designated Director",
    bio: "Co-founder. A chartered accountant and former Vice President of the Delhi Stock Exchange, he continues to head the front office for the firm.",
    phone: "011-23350670",
    email: "sanjay@fesecurities.in",
  },
  {
    name: "Divij Kaul",
    initials: "DK",
    role: "Designated Director & CEO",
    bio: "Joined in early 2020 after working across multiple industries. Holds a double master’s degree in Marketing and looks after customer relationship management, business development, administration and front/back-office coordination.",
    phone: "011-23350672",
    email: "divij@fesecurities.in",
  },
  {
    name: "Anil Kumar",
    initials: "AK",
    role: "Compliance Officer",
    bio: "Coordinates back-office operations and compliance for the firm.",
    phone: "9810787578",
    email: "anil@fesecurities.in",
  },
] as const;

/** “Meet the Team”, as published on the official About page (image), with contact details from the KMP table. */
export const team = [
  {
    name: "Sanjay Kaul",
    initials: "SK",
    role: "Director",
    bio: "With a bachelors in Science and a CA qualification Sanjay Kaul was the former Vice President of the Delhi Stock Exchange and has been in this line of work since 1990 and has been running the company for over 26 years. He has acquired skills in technical analysis, fundamental analysis and financial management.",
    phone: "011-23350670",
    email: "sanjay@fesecurities.in",
  },
  {
    name: "Divij Kaul",
    initials: "DK",
    role: "Director",
    bio: "With nearly 3 years of experience in the equities market Divij has a Bachelors in Business Management, a Masters in Marketing and a MBA in marketing. He looks after the day to day running of the company with over 13 years of professional experience.",
    phone: "011-23350672",
    email: "divij@fesecurities.in",
  },
  {
    name: "Anju Saxena",
    initials: "AS",
    role: "Key Front Office Personnel",
    bio: "Anju has been in the financial markets for the last 27 years and is a certified dealer on the NSE and BSE systems and has a skill set of dealing with clients specially with regards to market trends/analysis and technical analysis.",
    phone: "",
    email: "",
  },
  {
    name: "Anil Kumar",
    initials: "AK",
    role: "Compliance Officer",
    bio: "With a background in MSc Chemistry and around 20 years of experience in financial markets Anil joined our team in December 2020. He has certifications in NISM I, IIIA, VII, VIII and MCCP Certification.",
    phone: "9810787578",
    email: "anil@fesecurities.in",
  },
] as const;

/** Default escalation matrix, in order (Level 1 first). Editable in the admin panel. */
export const defaultEscalation: { title: string; name: string; phone: string; email: string }[] = [
  {
    title: "Customer Care / Client Servicing",
    name: "Dharampal Singh",
    phone: "8130641462",
    email: "dharampal@fesecurities.in",
  },
  {
    title: "Head of Customer Care / Client Servicing",
    name: "Harisankar Dey",
    phone: "9871197743",
    email: "harisankar@fesecurities.in",
  },
  {
    title: "Compliance Officer",
    name: "Anil Kumar",
    phone: "9810787578",
    email: "anil@fesecurities.in",
  },
  {
    title: "Chief Executive Officer (CEO)",
    name: "Divij Kaul",
    phone: "+91 99103 34461",
    email: "divij@fesecurities.in",
  },
];

export const escalationMatrix = (cmsSite.contact?.escalation ?? defaultEscalation).map((e, i) => ({ level: `Level ${i + 1}`, ...e }));

export const authorisedPersons = [
  {
    name: "Investment Centre (Prop. Sajal Gupta)",
    code: "AP0684000041",
    segment: "NSE – CM",
    status: "Approved",
    address: "B-102 Neeti Bagh, New Delhi, Delhi – 110049",
    terminals: "N / 0",
  },
  {
    name: "Investment Centre (Prop. Sajal Gupta)",
    code: "AP0130570198031",
    segment: "BSE – CM",
    status: "Approved",
    address: "B-102 Neeti Bagh, New Delhi, Delhi – 110049",
    terminals: "N / 0",
  },
] as const;

export const empanelments = [
  "Quant Mutual Fund",
  "The Oriental Insurance Co. Ltd.",
  "Agricultural Insurance Company of India",
] as const;

export const whyUs = [
  "We have a vast array of experience spread across our key management personnel",
  "We have been providing stock broking services to a host of High Net Worth Individuals, Corporates and Institutions for over 28 years",
  "We are pretty strong in our research specially for companies based out of North India and we specialize in Micro, Small and Mid Cap companies",
  "We do a thorough fundamental analysis of companies using websites such as Screener. We also try and connect with the investor relations team of companies that we find potential in",
  "We also use trading softwares such as Metastock or Trading view for both the cash and futures and options segment as well as trading strategies",
  "We follow our investments and potential investments by attending their conference calls, going through their investor presentations and also tracking local as well as global news that affects our markets",
  "We have a mix of seasoned as well as new age people within our team that keeps up on our toes with fresh ideas and fresh ways of thinking",
  "We have a 100% track record on no complaints since our inception and issue free audits",
  "We are expanding and have a diversified set of services/products that we offer to our existing and potential clients",
] as const;

export const bankAccounts = [
  {
    purpose: "For trading account dealings",
    bank: "HDFC Bank",
    accountName: "FE SECURITIES PVT LTD – USCNB ACCOUNT",
    accountNumber: "00030140000272",
    ifsc: "HDFC0000003",
    micr: "110240001",
    upi: "fesecurities.brk@validhdfc",
    qr: "/documents/images/upi-qr-hdfc-trading.jpeg",
  },
  {
    purpose: "For Portfolio Management Services (PMS) dealings",
    bank: "State Bank of India",
    accountName: "F E SECURITIES PRIVATE LIMITED",
    accountNumber: "43942966257",
    ifsc: "SBIN0009995",
    micr: "400002133",
    upi: "fesecurities.pms@validsbi",
    qr: "/documents/images/upi-qr-sbi-pms.jpeg",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Links — preserved exactly from the original website                 */
/* ------------------------------------------------------------------ */

/** Addresses as written into the site. The admin panel can override the editable ones (see `links`). */
export const defaultLinks = {
  openAccount: "https://ekyc.fesecurities.in/",
  reKyc: "https://ekyc.fesecurities.in/rekyc",
  closure: "https://ekyc.fesecurities.in/closureLogin",
  fundTransfer: "http://funds.fesecurities.in:9002/Paynetz/fundtransfer.aspx",
  backOffice: "https://backoffice.fesecurities.in:8085/capexweb/capexweb/",
  accountOpeningPdf: `${WP}/2025/01/Procedure-for-account-opening.pdf`,
  webTrade: "https://webtrade.fesecurities.in/#!/app",
  // Served from this site at the old WordPress address, so existing links keep working.
  exeTrade: "/wp-content/themes/FinancialService/TWS_x64_Internet.zip",
  iosApp: "https://apps.apple.com/in/app/fesecu/id6444787023",
  androidApp: "https://play.google.com/store/apps/details?id=com.fesec.xts&pcampaignid=web_share",
  ipo: "https://fesecurities.eipo.finovo.tech/",
  ipoList: "https://fesecurities.eipo.finovo.tech/?section=ipos",
  ipoTool: "https://meon.space/static/fesecurities/fesecurities.html",
  sgb: "https://ipo.fesecurities.in/",
  sgbApply: "https://meon.space/sgb/fesecurities",
  sgbRbiFaq: "https://www.rbi.org.in/Scripts/FAQView.aspx?Id=109",
  pmsPage: "/pms",
  pmsDisclosure: `${WP}/2025/11/PMS-Disclosure-documents-1.pdf`,
  pmsCharter: `${WP}/2025/06/Annexure-A-Investor-Charter-in-Respect-of-Portfolio-Management-Services.pdf`,
  pmsComplaints: "/pms/investor-complaints",
  pmsAccredited: `${WP}/2025/06/Annexure-D-Accredited-Investor-Framework-1.pdf`,
  pmsFeeCalculator: "/pms/fee-calculator",
  scores: "https://scores.sebi.gov.in/",
  odr: "https://smartodr.in/login",
  nseNicePlus: "https://investorhelpline.nseindia.com/NICEPLUS/",
  bseComplaint: "https://bsecrs.bseindia.com/ecomplaint/frmInvestorHome.aspx",
  cdslGrievance: "https://www.cdslindia.com/Footer/grievances.aspx",
  cdslEvoting: "https://evoting.cdslindia.com/Evoting/EvotingLogin",
  nsdlEvoting: "https://www.evoting.nsdl.com/",
  clientCollateral: "https://investorhelpline.nseindia.com/ClientCollateral/welcomeCLUser",
  vigilance: "https://pledge.mygov.in/cvc/",
  investorCharterPage: "/investor-charter",
  disclaimerPage: "/disclaimer",
  disclosurePage: "/disclosure",
  privacyPage: "/privacy-policy",
  termsPage: "/terms-of-use",
  websitePolicyPage: "/website-policy",
  linksPage: "/links",
  termsPolicyPdf: `${WP}/2022/10/fes_Terms-Conditions-Policy.pdf`,
  riskDerivativesPdf: `${WP}/2024/06/RISK-DISCLOSURES-ON-DERIVATIVES.pdf`,
  kycValidationPdf: `${WP}/2024/06/KYC-Validation-Process.pdf`,
  freezingPolicyPdf: `${WP}/2024/07/Policy-for-voluntary-freezing-of-clients-online-access.pdf`,
  freezingRequestPdf: `${WP}/2024/08/Request-for-freezing.pdf`,
  incapacitatedSopPdf: `${WP}/2026/01/Nomination-SOP-Final-2-8-1.pdf`,
  tariffChartPdf: `${WP}/2026/05/TARIFF-CHART.pdf`,
} as const;

export type LinkKey = keyof typeof defaultLinks;

/**
 * Every link the site uses. Portal addresses (Trading & account links) and library entries that
 * other pages link to (Links & downloads) come from the admin panel when set there.
 */
export const links: Record<LinkKey, string> = {
  ...defaultLinks,
  ...(Object.fromEntries(
    Object.entries(cmsSite.links ?? {}).filter(([k, v]) => k in defaultLinks && typeof v === "string" && v),
  ) as Partial<Record<LinkKey, string>>),
};

export const platforms = [
  {
    id: "web",
    name: "Web Based",
    description: "Trade and invest from your browser. Nothing to install.",
    href: links.webTrade,
    cta: "Log in to web trading",
  },
  {
    id: "ios",
    name: "iOS App",
    description: "The FESECU app for iPhone, for placing orders on the go.",
    href: links.iosApp,
    cta: "App Store",
  },
  {
    id: "android",
    name: "Android App",
    description: "The FE Securities trading app for Android devices.",
    href: links.androidApp,
    cta: "Google Play",
  },
  {
    id: "exe",
    name: "Exe Based",
    description: "Desktop terminal for Windows. Mac users can use the web or mobile apps.",
    href: links.exeTrade,
    cta: "Download for Windows",
  },
  {
    id: "call",
    name: "Call & Trade",
    description: "Prefer to go old school? Call our trading desk and place orders directly.",
    href: "tel:01123350670",
    cta: "011-23350670",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Investor awareness messages (as published on the original website)  */
/* ------------------------------------------------------------------ */

export const attentionInvestors = [
  "Prevent unauthorised transactions in your demat account: update your mobile number with your Depository Participant. Receive alerts on your registered mobile for all debit and other important transactions in your demat account directly from CDSL on the same day. Issued in the interest of investors.",
  "KYC is a one-time exercise while dealing in securities markets. Once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary.",
  "No need to issue cheques by investors while subscribing to IPO. Just write the bank account number and sign in the application form to authorise your bank to make payment in case of allotment. No worries for refund as the money remains in investor’s account.",
  "Check your securities / MF / bonds in the consolidated account statement issued by NSDL / CDSL every month. Issued in the interest of investors.",
  "Stock brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.",
  "Update your mobile number & email ID with your stock broker / depository participant and receive OTP directly from the depository on your email ID and/or mobile number to create pledge.",
  "Pay 20% upfront margin of the transaction value to trade in the cash market segment.",
  "Investors may please refer to the Exchange’s Frequently Asked Questions (FAQs) issued vide circular reference NSE/INSP/45191 dated July 31, 2020 and NSE/INSP/45534 dated August 31, 2020 and other guidelines issued from time to time in this regard.",
] as const;

export const optionsPrecautions = {
  intro:
    "As per Exchange Circular NSE/INSP/52900 dated 06-07-2022 regarding precautions to be followed by clients while dealing in Options:",
  points: [
    "Do not share your trading credentials (login ID & passwords including OTPs).",
    "Do not trade in leveraged products like options without proper understanding, which could lead to losses.",
    "Do not write / sell options or trade in option strategies based on tips, without basic knowledge & understanding of the product and its risks.",
    "Do not deal in unsolicited tips through WhatsApp, Telegram, YouTube, Facebook, SMS, calls, etc.",
    "Do not trade in “Options” based on recommendations from unauthorised / unregistered investment advisors and influencers.",
  ],
} as const;

export const sebiInvestingSimple = [
  "Understand Before You Invest",
  "Choose Regulated Investment Products",
  "Start Early, Stay Invested",
  "Beware of Investment Frauds",
] as const;

export const accountOpeningNote =
  "For Online Account Opening please keep a scanned copy in .jpg format of PAN Card, Cancelled Cheque, Signature and Aadhaar ready.";

export const footerQuickLinks: { label: string; href: string }[] = [
  { label: "About us", href: "/about" },
  { label: "Products & Services", href: "/services" },
  { label: "Start Investing", href: "/start-investing" },
  { label: "Open an account", href: "/open-account" },
  { label: "Account opening procedure", href: links.accountOpeningPdf },
  { label: "Contact us", href: "/contact" },
  { label: "Feedback", href: "/feedback" },
  { label: "Advisory for Investors", href: "/advisory" },
  { label: "Investor Charter", href: "/investor-charter" },
  { label: "Investor Complaints", href: "/investor-complaints" },
  { label: "Notices", href: "/notices" },
  { label: "Links & Downloads", href: "/links" },
  { label: "Filing a complaint", href: "/grievance-redressal" },
  { label: "SEBI SCORES", href: "/sebi-scores" },
  { label: "ODR Portal", href: links.odr },
  { label: "CDSL e-Voting", href: links.cdslEvoting },
  { label: "NSDL e-Voting", href: links.nsdlEvoting },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Disclosure", href: "/disclosure" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Terms and Conditions Policy", href: links.termsPolicyPdf },
  { label: "Website Policy", href: "/website-policy" },
  { label: "RISK Disclosures on Derivatives", href: links.riskDerivativesPdf },
  { label: "KYC validation", href: "/kyc-validation" },
  { label: "Policy for Voluntary Freezing of Clients’ Online Access", href: links.freezingPolicyPdf },
  { label: "Request for freezing", href: links.freezingRequestPdf },
  { label: "Check Client Collateral Details", href: links.clientCollateral },
  { label: "Vigilance Awareness Week 2025", href: links.vigilance },
  { label: "SOP for operation of accounts in case of an incapacitated investor", href: links.incapacitatedSopPdf },
  { label: "Back Office Access", href: links.backOffice },
];

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Investor Information", href: "/investor-information" },
  { label: "Contact", href: "/contact" },
] as const;
