import { contact, links } from "./site";

export type ServiceLink = { label: string; href: string };

export type Service = {
  id: string;
  title: string;
  short: string;
  category: "Trade" | "Invest" | "Wealth" | "Infrastructure";
  icon: "chart" | "derivatives" | "ipo" | "gold" | "pms" | "vault";
  /** Paragraphs adapted from the official Products / PMS pages. */
  body: string[];
  highlights: string[];
  links: ServiceLink[];
};

export const services: Service[] = [
  {
    id: "equities",
    title: "Trade / Invest in Equities",
    short: "Intraday, BTST or long-term wealth creation on NSE and BSE.",
    category: "Trade",
    icon: "chart",
    body: [
      "Whether you are in the equities market to generate income via intra day trading, BTST trades or any other trading strategy you may adopt or you are a long term investor looking to generate wealth, we have the platform and tools to help you achieve your goals. You can choose to do this either on the National Stock Exchange (NSE) platform or the Bombay Stock Exchange Platform (BSE), we are members of both exchanges.",
    ],
    highlights: ["NSE Capital Market member since 1995", "BSE Capital Market member since 2005", "Web, mobile, desktop & call-and-trade"],
    links: [{ label: "Start investing", href: "#platforms" }],
  },
  {
    id: "derivatives",
    title: "Trade in Equity Derivatives",
    short: "Licensed broker for the NSE Futures & Options segment.",
    category: "Trade",
    icon: "derivatives",
    body: [
      "If you enjoy trading within the equity derivative space or are looking to start doing this, we have that covered for you as well as we are licensed brokers for the National Stock Exchange (NSE) Futures and Options (F&O) segment.",
    ],
    highlights: ["NSE F&O (SCM) member since 2006", "Income proof required to activate F&O"],
    links: [
      { label: "Start investing", href: "#platforms" },
      { label: "Risk disclosures on derivatives", href: links.riskDerivativesPdf },
    ],
  },
  {
    id: "ipo",
    title: "IPO Applications",
    short: "Apply for Initial Public Offers as a retail or HNI investor.",
    category: "Invest",
    icon: "ipo",
    body: [
      "We offer the option for customers to apply for Initial Public Offers of companies looking to list on the stock exchanges. We have the option of both retail as well as HNI applications via our IPO tool. Retail investors have to pay for this using their UPI whereas HNI investors will have to use the ASBA route via their bank accounts.",
    ],
    highlights: ["Retail applications via UPI", "HNI applications via ASBA", "No cheques: money stays in your account until allotment"],
    links: [
      { label: "Apply for an IPO", href: links.ipo },
      { label: "View current IPOs", href: links.ipoList },
      { label: "IPO application tool", href: links.ipoTool },
    ],
  },
  {
    id: "sgb",
    title: "Sovereign Gold Bonds",
    short: "Government securities denominated in grams of gold.",
    category: "Invest",
    icon: "gold",
    body: [
      "These are government securities denominated in grams of gold. They are substitutes for holding physical gold. You can apply for a SGB tranche when it is announced by the government which can be done through us. we will keep you posited when this happens.",
    ],
    highlights: ["Substitute for physical gold", "Apply when a tranche is announced"],
    links: [
      { label: "Sovereign Gold Bonds", href: links.sgb },
      { label: "RBI FAQs on SGB", href: links.sgbRbiFaq },
    ],
  },
  {
    id: "pms",
    title: "Portfolio Management Services",
    short: "SEBI registered PMS, Reg. No. INP000009269.",
    category: "Wealth",
    icon: "pms",
    body: [
      "In financial services, PMS stands for Portfolio Management Services, a professional investment management service where skilled professionals manage clients’ portfolios, aiming to maximize returns while managing risk, often with personalized strategies.",
      "We are now a SEBI registered Portfolio Management Services provider with SEBI Registration Number INP000009269. We offer discretionary portfolio management services catered towards unique investors who can be high net worth individuals or institutions. Our investments will primarily in listed Indian equities, we will be rolling this out soon, watch this space for more information.",
    ],
    highlights: ["Discretionary PMS", "Primarily listed Indian equities", "For HNIs & institutions"],
    links: [
      { label: "Disclosure Document", href: links.pmsDisclosure },
      { label: "Investor Charter", href: links.pmsCharter },
      { label: "Investor Complaints", href: links.pmsComplaints },
      { label: "Annexure D – Accredited Investor Framework", href: links.pmsAccredited },
      { label: "Fee Calculator", href: links.pmsFeeCalculator },
    ],
  },
  {
    id: "depository",
    title: "Depository Services",
    short: "CDSL depository participant for demat and record keeping.",
    category: "Infrastructure",
    icon: "vault",
    body: [
      "We have been a depository Participant with CDSL since 2016 and provide services linked to our depository to all our clients such as dematerialization of securities or maintaining a record of all securities etc. If you want to avail of these services in any way please drop us an email at fes@fesecurities.in.",
    ],
    highlights: ["CDSL DP registration IN-DP-273-2016", "DP ID 12046900", "Dematerialisation & safekeeping"],
    links: [{ label: "Email fes@fesecurities.in", href: "mailto:fes@fesecurities.in" }],
  },
];

export const pmsExplainer = [
  {
    title: "Personalised strategies",
    text: "Customised investment strategies based on the investor’s risk tolerance, financial goals and investment objectives.",
  },
  {
    title: "Professional management",
    text: "Experienced professionals manage the portfolio, making investment decisions, buying and selling securities, and monitoring performance.",
  },
  {
    title: "Discretionary vs. non-discretionary",
    text: "In discretionary PMS the manager decides without per-trade approval; in non-discretionary PMS the manager needs client approval for each transaction.",
  },
] as const;

/** Account opening — from the official “Procedure for Opening Demat and Trading Account”. */
export const accountOpening = {
  online: [
    { title: "PAN Card", text: "Self-attested copy with signature under “Applicant Signature”." },
    { title: "Signature proof", text: "Scanned signature in black or blue ballpoint / ink pen (no markers)." },
    { title: "Aadhaar Card", text: "Masked Aadhaar (only last 4 digits visible), downloaded from myaadhaar.uidai.gov.in." },
    { title: "Mobile number", text: "Must be linked to Aadhaar." },
    { title: "Bank proof", text: "Personalised cancelled cheque, or bank statement / passbook showing account details, MICR and IFSC." },
    { title: "Income proof (F&O only)", text: "6-month bank statement, salary slip, ITR, Form 16, net-worth certificate or demat holdings statement." },
  ],
  notes: [
    "PAN must be linked with Aadhaar. It may take up to 7 days to update in IT records.",
    "Visit ekyc.fesecurities.in to complete the e-sign process and follow the instructions provided.",
    "Offline: download the application form, affix & sign a passport-size photo, complete In-Person Verification (webcam or in person), and email soft copies to fes@fesecurities.in before couriering hard copies.",
  ],
  // As per the DP tariff chart: no charge for opening a demat (or trading) account; the Rs. 250 / Rs. 750
  // figures are annual maintenance charges for non-BSDA demat accounts, levied at the beginning of the year.
  charges: [
    { label: "Demat & trading account opening", value: "Nil" },
    { label: "Individual demat, annual maintenance", value: "Rs. 250 + GST" },
    { label: "Corporate demat, annual maintenance", value: "Rs. 750 + GST" },
  ],
  chargesNote: "Annual maintenance charges apply to non-BSDA demat accounts and are levied at the beginning of the year.",
  offline: [
    { title: "Application form", text: "Equity trading and demat account form, downloadable from the Links & downloads page. DDPI (on stamp paper) is optional." },
    { title: "Passport-size photo", text: "Affix and sign across the equity and derivatives applications." },
    { title: "PAN Card", text: "Self-attested copy with the signature under “Applicant Signature”." },
    { title: "Address proof", text: "Self-attested: driving licence, voter ID, passport or Aadhaar (masked, only the last 4 digits visible)." },
    { title: "Bank proof", text: "Personalised cancelled cheque with printed name, or bank statement / passbook showing account number, bank logo, seal, MICR and IFSC." },
    { title: "Income proof (F&O only)", text: "Any one of the income proofs listed for F&O trading." },
  ],
  ipv: "As part of the mandatory In-Person Verification (IPV) requirement for all brokers, webcam or a physical verification is required.",
  offlineSteps: [
    "Keep all forms and supporting documents ready.",
    "E-mail the soft copy of all the forms to fes@fesecurities.in. The forms will be reviewed and you will be informed if any corrections are required.",
    "After the forms are reviewed, courier the documents and a cheque in favour of FE Securities Pvt. Ltd for the annual maintenance charges (opening the account is free).",
  ],
  aadhaarRule:
    "An individual demat and trading account can be opened online if the mobile number is linked to the Aadhaar. As per the regulations, new accounts cannot be opened if the PAN is not linked with Aadhaar. Even if Aadhaar is successfully linked with PAN, it must still be updated in the IT records, which can take up to 7 working days.",
  courier: "FE SECURITIES PVT LTD, 814 Arunachal Building, 19 Barakhamba Road, New Delhi – 110001",
  support: `011-23350670 / ${contact.mobileDigits}`,
  interests: ["Equity", "Equity Derivatives", "IPO", "Bonds", "Depository Services", "All", "Others"],
  incomeProof: [
    "Bank statement (last 6 months) with average balance > Rs. 10,000",
    "Salary slip (monthly income > Rs. 15,000)",
    "ITR acknowledgment (annual income > Rs. 1,20,000)",
    "Form 16 (annual income > Rs. 1,20,000)",
    "Net worth certificate (> Rs. 10,00,000)",
    "Demat holdings statement (value > Rs. 10,000)",
  ],
} as const;
