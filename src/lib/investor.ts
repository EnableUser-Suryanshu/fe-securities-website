import { DOCS, links } from "./site";
import { cmsContent, type CmsLibrarySection } from "./cms-content";

const WP = DOCS;

export type DocCategory = "Investor Charter & Rights" | "Policies" | "Disclosures" | "Forms & KYC" | "Regulators & Portals";

export type InvestorDoc = {
  title: string;
  href: string;
  category: DocCategory;
  type: "PDF" | "ZIP" | "DOC" | "DOCX" | "XLS" | "XLSX" | "Page" | "Portal";
  /** Fixed name for entries other pages link to (shown as “used elsewhere” in the admin panel). */
  key?: string;
};

export const docCategories: DocCategory[] = [
  "Investor Charter & Rights",
  "Policies",
  "Disclosures",
  "Forms & KYC",
  "Regulators & Portals",
];

/** Every document and link listed on the original “Links”, footer and PMS pages. */
export const defaultDocuments: InvestorDoc[] = [
  // Investor charter & rights
  { title: "Investor Charter (Stock Brokers & Depository Participants)", href: links.investorCharterPage, category: "Investor Charter & Rights", type: "Page", key: "investorCharterPage" },
  { title: "Annexure A: Investor Charter (Stock Brokers)", href: `${WP}/2022/06/Annexure-A-Investor-charter-stock-brokers.pdf`, category: "Investor Charter & Rights", type: "PDF", key: "brokerCharterPdf" },
  { title: "Annexure A – Investor Charter in respect of Portfolio Management Services", href: links.pmsCharter, category: "Investor Charter & Rights", type: "PDF", key: "pmsCharter" },
  { title: "Rights and Obligations of Beneficial Owner and Depository Participant", href: `${WP}/2026/12/RIGHT-AND-OBLIGATION-FORM.pdf`, category: "Investor Charter & Rights", type: "PDF", key: "rightsAndObligations" },
  { title: "Client Registration Documents in Vernacular Languages (NSE)", href: "https://www.nseindia.com/trade/members-client-registration-documents", category: "Investor Charter & Rights", type: "Portal" },
  { title: "Code of Conduct for Depositories", href: "https://www.wealthdiscovery.in/static/codeofconductfordepositories.pdf", category: "Investor Charter & Rights", type: "PDF" },
  { title: "Code of Conduct for Participants", href: "https://www.wealthdiscovery.in/static/codeofconductforparticipants.pdf", category: "Investor Charter & Rights", type: "PDF" },
  { title: "CDSL IPF Policy", href: "https://www.cdslindia.com/downloads/Investors/FAQs/CDSL%20IPF%20Policy.pdf", category: "Investor Charter & Rights", type: "PDF" },
  { title: "CDSL IPF Policy FAQ", href: "https://www.cdslindia.com/downloads/Investors/FAQs/CDSL%20IPF%20Policy%20FAQ.pdf", category: "Investor Charter & Rights", type: "PDF" },
  { title: "Depository Investor Charter, services and grievance mechanism (NSDL)", href: "https://nsdl.co.in/downloadables/pdf/Investor_Charter_link.pdf", category: "Investor Charter & Rights", type: "PDF" },

  // Policies
  { title: "PMLA Policies", href: `${WP}/2026/01/PMLA-POLCY-UPDATED-2025.pdf`, category: "Policies", type: "PDF" },
  { title: "Risk Management System Policy", href: `${WP}/2020/11/RISK-MANAGEMENT-SYSTEM-POLICY.pdf`, category: "Policies", type: "PDF" },
  { title: "Policy on Inactive / Dormant Accounts", href: `${WP}/2021/12/Policy-on-Inactive-dormant-accounts.pdf`, category: "Policies", type: "PDF" },
  { title: "Policy for Voluntary Freezing of Clients’ Online Access", href: links.freezingPolicyPdf, category: "Policies", type: "PDF", key: "freezingPolicyPdf" },
  { title: "Terms and Conditions Policy", href: links.termsPolicyPdf, category: "Policies", type: "PDF", key: "termsPolicyPdf" },
  { title: "Exchange Guidelines on Margin Collection", href: `${WP}/2020/11/NSE-guideline-margincollection.pdf`, category: "Policies", type: "PDF" },
  { title: "Monitoring of Collateral at Client Level", href: `${WP}/2021/10/Monitoring-of-collateral-at-client-level.pdf`, category: "Policies", type: "PDF", key: "collateralMonitoring" },
  { title: "SOP for Operation of Accounts in Case of an Incapacitated Investor", href: links.incapacitatedSopPdf, category: "Policies", type: "PDF", key: "incapacitatedSopPdf" },
  { title: "KYC Validation Process", href: links.kycValidationPdf, category: "Policies", type: "PDF", key: "kycValidationPdf" },
  { title: "Privacy Policy", href: links.privacyPage, category: "Policies", type: "Page", key: "privacyPage" },
  { title: "Terms of Use", href: links.termsPage, category: "Policies", type: "Page", key: "termsPage" },
  { title: "Website Policy", href: links.websitePolicyPage, category: "Policies", type: "Page", key: "websitePolicyPage" },

  // Disclosures
  { title: "Risk Disclosures on Derivatives", href: links.riskDerivativesPdf, category: "Disclosures", type: "PDF", key: "riskDerivativesPdf" },
  { title: "PMS Disclosure Document", href: links.pmsDisclosure, category: "Disclosures", type: "PDF", key: "pmsDisclosure" },
  { title: "Annexure D – Accredited Investor Framework", href: links.pmsAccredited, category: "Disclosures", type: "PDF", key: "pmsAccredited" },
  { title: "Attention Investors", href: `${WP}/2021/12/Attention-Investors-1.pdf`, category: "Disclosures", type: "PDF" },
  { title: "SEBI Circular: Flashing a Link to SCORES on Demat Dashboards", href: `${WP}/2020/09/SEBI-CIRCULAR-26032018.pdf`, category: "Disclosures", type: "PDF" },
  { title: "SEBI Guidelines: Arbitration Mechanism", href: `${WP}/2020/09/Arbitration-Mechanism-in-Stock-Mkt..pdf`, category: "Disclosures", type: "PDF" },
  { title: "SEBI Guidelines: Arbitration Mechanism in Stock Market (Annexure I)", href: `${WP}/2020/09/Annexure-I.pdf`, category: "Disclosures", type: "PDF" },
  { title: "Disclaimer", href: links.disclaimerPage, category: "Disclosures", type: "Page", key: "disclaimerPage" },
  { title: "Disclosure", href: links.disclosurePage, category: "Disclosures", type: "Page", key: "disclosurePage" },

  // Forms & KYC
  { title: "Account opening procedure", href: links.accountOpeningPdf, category: "Forms & KYC", type: "PDF", key: "accountOpeningPdf" },
  { title: "KRA Form, Individual (CVL)", href: `${WP}/2026/05/CVL-KRA-INDIVIDUAL-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "kraIndividual" },
  { title: "KRA Form, Corporate & HUF (CVL)", href: `${WP}/2026/05/CVL-KRA-NON-INDIVIDUAL-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "kraNonIndividual" },
  { title: "Central KYC Form, Individual", href: `${WP}/2020/11/INDIVIDUAL-1.zip`, category: "Forms & KYC", type: "ZIP", key: "ckycIndividual" },
  { title: "FATCA & CRS, Individual", href: `${WP}/2020/11/FATCA-INDVL.zip`, category: "Forms & KYC", type: "ZIP", key: "fatcaIndividual" },
  { title: "FATCA & CRS, Company", href: `${WP}/2020/11/FATCA-CO.zip`, category: "Forms & KYC", type: "ZIP", key: "fatcaCompany" },
  { title: "FATCA & CRS, HUF", href: `${WP}/2020/11/FATCA-HUF.zip`, category: "Forms & KYC", type: "ZIP", key: "fatcaHuf" },
  { title: "FESPL DP Account Opening Form", href: `${WP}/2026/05/ACCOUNT-OPENING-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "dpAccountOpeningForm" },
  // Latest SEBI nomination format (Annexure-A, with the Annexure-B opt-out declaration) and the CDSL SMS alerts form, December 2026.
  { title: "Nomination Form for Demat Account and MF Folios", href: `${WP}/2026/12/NOMINATION-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "nominationForm" },
  { title: "CDSL SMS Alerts Registration / Modification Form", href: `${WP}/2026/12/SMS-ALERTS-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "smsAlertsForm" },
  { title: "SARAL Account Opening Form", href: `${WP}/2026/06/NEW-SARAL-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "saralForm" },
  { title: "KYC Annexure 2.1, NRI", href: `${WP}/2020/11/Kyc-Annexure-2.1-NRI.pdf`, category: "Forms & KYC", type: "PDF", key: "kycAnnexureNri" },
  { title: "Aadhaar Consent", href: `${WP}/2020/11/AADHAAR-CONSENT.zip`, category: "Forms & KYC", type: "ZIP", key: "aadhaarConsent" },
  { title: "FESPL Trading Account Opening Form", href: `${WP}/2021/10/FESPL-TRADING-ACCOUNT-OPEN-FORM.pdf`, category: "Forms & KYC", type: "PDF", key: "tradingAccountOpeningForm" },
  { title: "KYC Mandatory Documents", href: `${WP}/2021/12/KYC-MANDATORY-DOCUMENTS.pdf`, category: "Forms & KYC", type: "PDF", key: "kycMandatoryDocuments" },
  { title: "Revalidation Format (FES 17-2-20)", href: `${WP}/2020/11/Revalidation-Format-FES-17-2-20.pdf`, category: "Forms & KYC", type: "PDF", key: "revalidationFormat" },
  { title: "Change of DP and Bank Details", href: `${WP}/2020/11/Change-of-DP-and-Bank-details.zip`, category: "Forms & KYC", type: "ZIP", key: "changeOfDpBankDetails" },
  { title: "Trading Account Closure", href: `${WP}/2020/11/TRADING-ACCOUNT-CLOSURE.pdf`, category: "Forms & KYC", type: "PDF", key: "tradingAccountClosure" },
  { title: "Request for Freezing", href: links.freezingRequestPdf, category: "Forms & KYC", type: "PDF", key: "freezingRequestPdf" },
  { title: "DP Tariff Chart", href: links.tariffChartPdf, category: "Forms & KYC", type: "PDF", key: "tariffChartPdf" },

  // Regulators & portals
  { title: "SEBI", href: "https://www.sebi.gov.in/", category: "Regulators & Portals", type: "Portal" },
  { title: "NSE", href: "https://www.nseindia.com", category: "Regulators & Portals", type: "Portal" },
  { title: "BSE", href: "https://www.bseindia.com", category: "Regulators & Portals", type: "Portal" },
  { title: "CDSL", href: "https://www.cdslindia.com", category: "Regulators & Portals", type: "Portal" },
  { title: "SEBI SCORES", href: links.scores, category: "Regulators & Portals", type: "Portal", key: "scores" },
  { title: "SMART ODR Portal", href: links.odr, category: "Regulators & Portals", type: "Portal", key: "odr" },
  { title: "NSE Investor Protection", href: "https://www1.nseindia.com/invest/content/defaulters_committee.htm", category: "Regulators & Portals", type: "Portal" },
  { title: "Rajiv Gandhi Equity Savings Scheme (RGESS)", href: "https://ww1.cdslindia.com/investors/RgessBenefitsNew.aspx", category: "Regulators & Portals", type: "Portal" },
  { title: "Check Client Collateral Details (NSE)", href: links.clientCollateral, category: "Regulators & Portals", type: "Portal", key: "clientCollateral" },
  { title: "CDSL e-Voting", href: links.cdslEvoting, category: "Regulators & Portals", type: "Portal", key: "cdslEvoting" },
  { title: "NSDL e-Voting", href: links.nsdlEvoting, category: "Regulators & Portals", type: "Portal", key: "nsdlEvoting" },
  { title: "CDSL List of Depository Participants", href: "https://www.cdslindia.com/DP/dplist.aspx", category: "Regulators & Portals", type: "Portal" },
  { title: "Vigilance Awareness Week 2025", href: links.vigilance, category: "Regulators & Portals", type: "Portal", key: "vigilance" },
];
const LIBRARY_CATEGORY: Record<CmsLibrarySection, DocCategory> = {
  charter: "Investor Charter & Rights",
  policies: "Policies",
  disclosures: "Disclosures",
  forms: "Forms & KYC",
  portals: "Regulators & Portals",
};

/** The library as published in the admin panel (Links & downloads), or the list above until it is set up there. */
export const documents: InvestorDoc[] = cmsContent.library
  ? (Object.keys(LIBRARY_CATEGORY) as CmsLibrarySection[]).flatMap((s) =>
      (cmsContent.library?.[s] ?? []).map((d) => ({ ...d, category: LIBRARY_CATEGORY[s], type: d.type as InvestorDoc["type"] })),
    )
  : defaultDocuments;

/** A library entry other pages link to, by its fixed key. Undefined if it was removed in the admin panel. */
export function docByKey(key: string): InvestorDoc | undefined {
  return documents.find((d) => d.key === key);
}


export type MonthlyReport = { label: string; href: string };

/** Stock broker / DP investor complaint data, as published monthly. */
export const defaultBrokerComplaints: { year: string; reports: MonthlyReport[] }[] = [
  { year: "2023", reports: [{ label: "Dec", href: `${WP}/2024/01/DECEMBER-2023.pdf` }] },
  {
    year: "2024",
    reports: [
      { label: "Jan", href: `${WP}/2024/03/January-2024.pdf` },
      { label: "Feb", href: `${WP}/2024/03/February-2024.pdf` },
      { label: "Mar", href: `${WP}/2024/04/March_20241.pdf` },
      { label: "Apr", href: `${WP}/2024/05/April-2024.pdf` },
      { label: "May", href: `${WP}/2024/08/May-2024.pdf` },
      { label: "Jun", href: `${WP}/2024/08/June-2024.pdf` },
      { label: "Jul", href: `${WP}/2024/09/July-2024.pdf` },
      { label: "Aug", href: `${WP}/2024/09/August-2024.pdf` },
      { label: "Sep", href: `${WP}/2024/12/Sept-2024.pdf` },
      { label: "Oct", href: `${WP}/2024/12/Oct-2024.pdf` },
      { label: "Nov", href: `${WP}/2024/12/Nov-2024.pdf` },
      { label: "Dec", href: `${WP}/2025/01/DEC-2024.pdf` },
    ],
  },
  {
    year: "2025",
    reports: [
      { label: "Jan", href: `${WP}/2025/03/JAN-2025.pdf` },
      { label: "Feb", href: `${WP}/2025/03/FEB-2025.pdf` },
      { label: "Mar", href: `${WP}/2025/06/March-2025.pdf` },
      { label: "Apr", href: `${WP}/2025/06/April-2025-.pdf` },
      { label: "May", href: `${WP}/2025/06/May-2025.pdf` },
      { label: "Jun", href: `${WP}/2025/08/JUNE-2025.pdf` },
      { label: "Jul", href: `${WP}/2025/08/JULY-2025.pdf` },
      { label: "Aug", href: `${WP}/2025/09/AUG-2025.pdf` },
      { label: "Sep", href: `${WP}/2025/11/September-2025-1.pdf` },
      { label: "Oct", href: `${WP}/2025/11/October-2025-1.pdf` },
      { label: "Nov", href: `${WP}/2025/12/NOVEMBER-2025.pdf` },
      { label: "Dec", href: `${WP}/2026/01/DECEMBER-2025.pdf` },
    ],
  },
  {
    year: "2026",
    reports: [
      { label: "Jan", href: `${WP}/2026/02/JANUARY-2026-1.pdf` },
      { label: "Feb", href: `${WP}/2026/04/FEBURARY-2026.docx` },
      { label: "Mar", href: `${WP}/2026/04/MARCH-2026-1.docx` },
      { label: "Apr", href: `${WP}/2026/05/APRIL-2026.pdf` },
      { label: "Jun", href: `${WP}/2026/07/JUNE-2026.pdf` },
      { label: "Jul", href: `${WP}/2026/08/JULY-2026.pdf` },
      { label: "Aug", href: `${WP}/2026/09/AUG-2026.pdf` },
      { label: "Sep", href: `${WP}/2026/11/SEP-2026.pdf` },
      { label: "Oct", href: `${WP}/2026/11/OCTOBER-2026.pdf` },
    ],
  },
];

/** PMS — Annexure B investor complaint data. */
export const defaultPmsComplaints: { year: string; reports: MonthlyReport[] }[] = [
  {
    year: "2025",
    reports: [
      { label: "Mar", href: `${WP}/2025/06/PMS-MARCH-2025-.pdf` },
      { label: "Apr", href: `${WP}/2025/06/PMS-APRIL-2025.pdf` },
      { label: "May", href: `${WP}/2025/06/PMS-MAY-2025.pdf` },
      { label: "Jun", href: `${WP}/2025/08/PMS-JUNE-2025.pdf` },
      { label: "Jul", href: `${WP}/2025/08/PMS-JULY-2025.pdf` },
      { label: "Aug", href: `${WP}/2025/09/PMS-AUGUST-2025.pdf` },
      { label: "Sep", href: `${WP}/2025/11/PMS-September-2025.pdf` },
      { label: "Oct", href: `${WP}/2025/11/PMS-October-2025.pdf` },
      { label: "Nov", href: `${WP}/2025/12/PMS-November-2025.pdf` },
      { label: "Dec", href: `${WP}/2026/01/PMS-DECEMBER-2025.pdf` },
    ],
  },
  {
    year: "2026",
    reports: [
      { label: "Jan", href: `${WP}/2026/02/PMS-JANUARY-2026.pdf` },
      { label: "Feb", href: `${WP}/2026/04/PMS-FEBRUARY-2026.docx` },
      { label: "Mar", href: `${WP}/2026/04/PMS-MARCH-2026.docx` },
      { label: "Apr", href: `${WP}/2026/05/PMS-APRIL-2026.pdf` },
      { label: "Jun", href: `${WP}/2026/07/PMS-JUNE-2026.pdf` },
      { label: "Jul", href: `${WP}/2026/08/PMS-JULY-2026.pdf` },
      { label: "Aug", href: `${WP}/2026/09/PMS-AUG-2026.pdf` },
      { label: "Sep", href: `${WP}/2026/11/PMS-SEP-2026.pdf` },
      { label: "Oct", href: `${WP}/2026/11/PMS-OCT-2026.pdf` },
    ],
  },
];
/** Monthly reports as published in the admin panel, or the lists above until they are set up there. */
export const brokerComplaints: { year: string; reports: MonthlyReport[] }[] = cmsContent.brokerComplaints ?? defaultBrokerComplaints;
export const pmsComplaints: { year: string; reports: MonthlyReport[] }[] = cmsContent.pmsComplaints ?? defaultPmsComplaints;


/** “Advisory for Investors” — official text. */
export const advisory = [
  "Beware of fixed/guaranteed/regular returns/ capital protection schemes. Brokers or their authorized persons or any of their associates are not authorized to offer fixed/guaranteed/regular returns/ capital protection on your investment or authorized to enter into any loan agreement with you to pay interest on the funds offered by you. Please note that in case of default of a member claim for funds or securities given to the broker under any arrangement/ agreement of indicative return will not be accepted by the relevant Committee of the Exchange as per the approved norms.",
  "Do not keep funds idle with the Stock Broker. Please note that your stock broker has to return the credit balance lying with them, within three working days in case you have not done any transaction within last 30 calendar days. Please note that in case of default of a Member, claim for funds and securities, without any transaction on the exchange will not be accepted by the relevant Committee of the Exchange as per the approved norms.",
  "Check the frequency of accounts settlement opted for. If you have opted for running account, please ensure that your broker settles your account and, in any case, not later than once in 90 days (or 30 days if you have opted for 30 days settlement). In case of declaration of trading member as defaulter, the claims of clients against such defaulter member would be subject to norms for eligibility of claims for compensation from IPF to the clients of the defaulter member. These norms are available on Exchange website at following link: https://www.nseindia.com/invest/about-defaulter-section.",
  "Brokers are not permitted to accept transfer of securities as margin. Securities offered as margin/ collateral MUST remain in the account of the client and can be pledged to the broker only by way of ‘margin pledge’, created in the Depository system. Clients are not permitted to place any securities with the broker or associate of the broker or authorized person of the broker for any reason. Broker can take securities belonging to clients only for settlement of securities sold by the client.",
  "Always keep your contact details viz. Mobile number/Email ID updated with the stock broker. Email and mobile number is mandatory and you must provide the same to your broker for updation in Exchange records. You must immediately take up the matter with Stock Broker/Exchange if you are not receiving the messages from Exchange/Depositories regularly.",
  "Don’t ignore any emails/SMSs received from the Exchange for trades done by you. Verify the same with the Contract notes/Statement of accounts received from your broker and report discrepancy, if any, to your broker in writing immediately and if the Stock Broker does not respond, please take this up with the Exchange/Depositories forthwith.",
  "Check messages sent by Exchanges on a weekly basis regarding funds and securities balances reported by the trading member, compare it with the weekly statement of account sent by broker and immediately raise a concern to the exchange if you notice a discrepancy.",
  "Please do not transfer funds, for the purposes of trading to anyone, including an authorized person or an associate of the broker, other than a SEBI registered Stock broker.",
] as const;

/** Notices page — client information. */
export const notices = [
  {
    title: "IFSC change after Syndicate Bank amalgamation",
    body: "Due to amalgamation, SYNB IFSC will not exist from 01.04.2021. Please get the NEW IFSC from CANARA BANK and advise us.",
  },
  {
    title: "Funds before buy trades",
    body: "Under new regulations, funds have to be received in the broker’s account before a buy trade. Non-HDFC Bank holders will need to use EFT or NEFT/RTGS (w.e.f. 01.12.2020).",
  },
  {
    title: "Access your financial, transaction & depository account online",
    body: "As our office is on a cloud-based server, clients / B.O.s can access and view their own accounts through our website: financial statements, scrip reports for transactions and demat holdings/transactions. For your security, the password system is not published; please call our back-office staff, who will assist and guide you through the first-time set-up.",
  },
  {
    title: "Induction of a Manager, Back Office",
    body: "Sh. Anil Kumar has joined and coordinates Back Office Operations. He can be contacted at our usual office numbers 23350670, 23350672, or on mobile 9810787578.",
  },
  {
    title: "Minimum upfront margin",
    body: "Pay minimum 20% upfront margin of the transaction value to trade in the cash market segment.",
  },
] as const;

/** Stock broker investor charter — rights and service timelines. */
export const investorRights = [
  "Ask for and receive information about the person handling your account and the firm.",
  "Receive complete information about the risks, obligations, and costs of any investment before investing.",
  "Receive a copy of all completed account forms and rights & obligation document.",
  "Receive accurate and understandable account statements.",
  "Understand the terms and conditions of transactions.",
  "Access funds in a prescribed manner and know about any limitations.",
  "Receive full information about charges and penalties in form of tariff sheet.",
  "Discuss grievances with the compliance team and get fair attention.",
  "Close your zero balance accounts online with minimal documentation.",
  "Get copies of all relevant broker policies and documents.",
  "Not be discriminated against among equivalent clients.",
  "Receive only code-compliant advertisement materials.",
  "Compensation from the Exchange Investor Protection Fund if broker defaults.",
  "Trade in derivatives after submitting financial documents.",
  "Get warnings for securities under surveillance.",
  "Access services and products if differently abled.",
  "Access to educational materials from MIIs and brokers.",
  "Trade on all exchanges of a segment unless opted out.",
  "Deal with multiple brokers without minimum business obligations.",
  "Access to escalation matrix for communication.",
  "Not be bound by clauses that go against regulatory provisions.",
] as const;

export const brokerTimelines = [
  { activity: "KYC entered into KRA System and CKYCR", timeline: "10 days of account opening" },
  { activity: "Client Onboarding", timeline: "Immediate, but not later than one week" },
  { activity: "Order execution", timeline: "Immediate on receipt of order, but not later than the same day" },
  { activity: "Allocation of Unique Client Code", timeline: "Before trading" },
  { activity: "Copy of duly completed Client Registration Documents to clients", timeline: "7 days from the date of upload of Unique Client Code to the Exchange by the trading member" },
  { activity: "Issuance of contract notes", timeline: "24 hours of execution of trades" },
  { activity: "Collection of upfront margin from client", timeline: "Before initiation of trade" },
  { activity: "Issuance of intimations regarding other margin due payments", timeline: "At the end of the T day" },
  { activity: "Settlement of client funds", timeline: "30 days / 90 days for running account settlement (RAS) as per the preference of client. If consent not given for RAS – within 24 hours of pay-out" },
  { activity: "‘Statement of Accounts’ for Funds, Securities and Commodities", timeline: "Weekly basis (Within four trading days of following week)" },
  { activity: "Issuance of retention statement of funds/commodities", timeline: "5 days from the date of settlement" },
  { activity: "Issuance of Annual Global Statement", timeline: "30 days from the end of the financial year" },
  { activity: "Investor grievances redressal", timeline: "30 days from the receipt of the complaint" },
] as const;

export const dpTimelines = [
  { activity: "Dematerialization of securities", timeline: "7 days" },
  { activity: "Rematerialization of securities", timeline: "7 days" },
  { activity: "Mutual Fund Conversion / Destatementization", timeline: "5 days" },
  { activity: "Re-conversion / Restatementisation of Mutual fund units", timeline: "7 days" },
  { activity: "Transmission of securities", timeline: "7 days" },
  { activity: "Registering pledge request", timeline: "15 days" },
  { activity: "Closure of demat account", timeline: "2 days" },
  { activity: "Settlement Instruction", timeline: "For T+1 day settlements, Participants shall accept instructions from the Clients, in physical form up to 4 p.m. (in case of electronic instructions up to 6.00 p.m.) on T day for pay-in of securities. For T+0 day settlements, Participants shall accept EPI instructions from the clients, till 11:00 AM on T day. Note: ‘T’ refers ‘Trade Day’" },
] as const;

export const dpResponsibilities = [
  "Deal with a SEBI registered DP for opening a demat account, KYC and depository activities.",
  "Provide complete documents for account opening and KYC. Fill all required details in your own handwriting and cancel out the blanks.",
  "Read all documents and conditions being agreed before signing the account opening form.",
  "Accept the Delivery Instruction Slip (DIS) book from your DP only (pre-printed with a serial number along with client ID), keep it in safe custody and do not sign or issue blank or partially filled DIS.",
  "Always mention details like ISIN and number of securities accurately.",
  "Inform any change in information linked to your demat account and obtain confirmation of updation in the system.",
  "Regularly verify balances and demat statements and reconcile with trades / transactions.",
  "Appoint nominee(s) to facilitate heirs in obtaining the securities in the demat account.",
  "Do not fall prey to fraudsters sending emails and SMSs luring you to trade in stocks / securities promising huge profits.",
] as const;

export const dpDosDonts = [
  "Always deal with a SEBI registered Depository Participant for opening a demat account.",
  "Read all the documents carefully before signing them.",
  "Before granting a Power of Attorney to an intermediary like a Stock Broker or PMS, carefully examine the scope and implications of the powers being granted.",
  "Always make payments to a registered intermediary using banking channels. No payment should be made in the name of an employee of the intermediary.",
  "Accept the DIS book from your DP only, keep it safe, strike out blank spaces, and never sign a blank DIS, as it is equivalent to a bearer cheque.",
  "Inform any change in your personal information (address, bank details, email, mobile) linked to your demat account and obtain confirmation of updation.",
  "Mention your mobile number and email ID in the account opening form to receive SMS alerts and updates directly from the depository.",
  "Ensure the mobile number and email ID linked to your demat account are the same as provided at account opening / updation.",
  "Do not share the password of your online trading and demat account with anyone.",
  "Do not share One Time Passwords (OTP) received from banks, brokers, etc. They are meant to be used by you only.",
  "Do not share login credentials of depository e-facilities such as e-DIS / demat gateway, SPEED-e / easiest with anyone else.",
  "Demat is mandatory for any transfer of securities of listed public limited companies, with few exceptions.",
  "For any grievance in respect of your demat account, write to the designated email IDs of the depositories or lodge it with SEBI online on SCORES.",
  "Keep a record of documents signed, DIS issued and account statements received.",
  "Verify the transaction statement carefully for all debits and credits; report any unauthorised entry to the DP or depository.",
  "Appoint a nominee to facilitate your heirs in obtaining the securities in your demat account.",
  "Register for the depository’s internet-based facility or mobile app to monitor your holdings.",
  "Ensure both holding and transaction statements are received periodically. You are entitled to a transaction statement every month if you have any transactions.",
  "Do not follow herd mentality for investments. Seek expert and professional advice for your investments.",
  "Beware of assured / fixed returns.",
] as const;

export const kraLinks = [
  { name: "CVL KRA", href: "https://validate.cvlindia.com/CVLKRAVerification_V1/" },
  { name: "KARVY KRA", href: "https://www.karvykra.com/KYC_Validation/Default.aspx" },
  { name: "NDML KRA", href: "https://kra.ndml.in/PREKYCProject/kyc" },
  { name: "DOTEX KRA", href: "https://www.nsekra.com/" },
  { name: "CAMS KRA", href: "https://qrkra.camsonline.com/KRAAADHAARWEB/MobileApp/ARV.aspx" },
] as const;

export const nicePlusSteps = [
  "Register on the NICE Plus portal (click on New User).",
  "Log in to NICE Plus with your registered user ID.",
  "Click on the ‘Add Complaints’ tab.",
  "Fill in the required details in the complaint form and click ‘Submit’.",
  "Verify the details and click ‘Confirm’ to register the complaint.",
  "A unique reference number is generated. Track the status on the dashboard.",
] as const;

export const disclaimerText = [
  "FE Securities Private Limited hereby excludes any liability, whether explicit or implied, regarding the correctness, completeness, or accuracy of the website for a particular purpose or any of its contents. By accessing this website, the user agrees that the Company will not be liable to pay any compensation and will also not be responsible for any direct, indirect or consequential loss or damage arising from the use of information and/or material contained on this website.",
  "FESPL may have open and investment interest in the stocks mentioned herein. Nothing contained herein should be construed as an offer to buy or sell or a solicitation of an offer to buy or sell. The value of any investment may fall as well as rise.",
  "The Stock Exchanges are not in any manner answerable, responsible or liable to any person or persons for any acts of omission or commission, errors, mistakes and/or violation, actual or perceived, by us or our partners, agents, associates etc., of any of the Rules, Regulations, Bye-laws of the Stock Exchange, SEBI Act or any other laws in force from time to time. The Stock Exchange is not answerable, responsible or liable for any information on this website or for any services rendered by our employees, our servants, and us.",
] as const;

export const disclosureText = [
  "FE Securities Pvt. Ltd. and its affiliates, officers, directors, and employees may from time to time have positions/holdings in securities/contracts/other investments mentioned herein & or derivatives/underlying thereof, or be engaged in any other transaction involving such investments/securities, and earn brokerage or other compensation or act as advisor or lender/borrower to such company(ies) or have other potential conflict of interest with respect to any recommendation and related information and opinions. Without limiting any of the foregoing, in no event shall FE Securities Pvt. Ltd., any of its affiliates or any third party involved in, or related to, computing or compiling the information have any liability for any damages of any kind.",
  "Declaration for pro trading: We, FE Securities Pvt. Ltd., hereby inform all our clients that besides trading on behalf of our clients, we also do proprietary trading in our own account.",
] as const;

/* ------------------------------------------------------------------ */
/* Dedicated pages (content as published on fesecurities.in)            */
/* ------------------------------------------------------------------ */

/** fesecurities.in/notices: “Important Client Information” bulletins and client letters. */
export const defaultNoticeBoard: { bulletins: string[]; letters: { title: string; body: string[]; signedBy?: string }[] } = {
  bulletins: [
    "Due to amalgamation, SYNB IFSC will not exist from 01.04.2021. Please get NEW IFSC from CANARA BANK and advise us.",
    "Prevent unauthorised transactions in your account – Update your Mobile numbers/Email IDs with your stock broker / DP. Receive information of your transactions directly from Exchange / Depository on your Mobile/Email at the end of the day.",
    "KYC is one time exercise while dealing in securities markets – once KYC is done through a SEBI registered intermediary (broker, DP etc.), you need not undergo the same process again when you approach another intermediary.",
    "No need to issue cheques by investors while subscribing to IPO under ASBA System. Just write the bank account number and sign in the application form to authorise your bank to make payment in case of allotment. No worries for refund as the money remains in investor’s account.",
    "Stock Brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.",
    "Pay minimum 20% upfront margin of the transaction value to trade in cash market segment.",
    "Update your mobile number & email Id with your stock broker/depository participant and receive OTP directly from depository on your email id and/or mobile number to create pledge.",
    "Please refer to the Exchange’s Frequently Asked Questions (FAQs) issued vide circular reference NSE/INSP/45191 dated July 31, 2020 and NSE/INSP/45534 dated August 31, 2020 and other guidelines issued from time to time in this regard.",
    "Under new regulations, funds have to be received in brokers account before buy trade. Non hdfc bank holders will need to use EFT OR NEFT/RTGS. w.e.f. 01.12.2020",
  ],
  letters: [
    {
      title: "Access to your financial / transactions and depository account through our website",
      body: [
        "As our office is on the Cloud Based Server, our Client / B.O. can access and view their own respective accounts through our website. This includes your own financial statement, scrip reports for transactions and also demat holdings/ transactions.",
        "For your security, the password system is not being published and we request you to call our back office staff who will assist and guide you for first time set up. Please avail this facility which is a simple process, and will assist in keeping you updated.",
      ],
      signedBy: "Ajai Bahadur",
    },
    {
      title: "Induction of a Manager – Back Office",
      body: [
        "This is to advise that Sh. Anil Kumar has joined and will coordinate the Back Office Operations. He is well experienced in the back office functions and is available in addition to existing staff.",
        "He can be contacted at our usual office nos: 23350670, 23350672. His mobile no. is 9810787578.",
      ],
      signedBy: "Ajai Bahadur",
    },
  ],
};

/** Notices and letters as published in the admin panel (Notices & announcements). */
export const noticeBoard = {
  bulletins: cmsContent.notices?.bulletins ?? defaultNoticeBoard.bulletins,
  letters: cmsContent.notices?.letters ?? defaultNoticeBoard.letters,
};

/** Short forms of the official “Attention investors” notices, rotating in the bar at the top of every page. */
export const defaultAnnouncements: { text: string; cta: string; href: string }[] = [
  { text: "Pay 20% upfront margin of the transaction value to trade in the cash market segment.", cta: "Notices", href: "/notices" },
  { text: "KYC is a one-time exercise while dealing in securities markets.", cta: "KYC validation", href: "/kyc-validation" },
  { text: "Update your mobile number with your Depository Participant to receive CDSL alerts the same day.", cta: "Notices", href: "/notices" },
  { text: "No need to issue cheques while subscribing to an IPO.", cta: "IPO Applications", href: "/services/ipo" },
  { text: "Open your demat and trading account online with e-KYC.", cta: "Open an account", href: links.openAccount },
];

export const announcements = cmsContent.notices?.announcements ?? defaultAnnouncements;

/** “Process to Verify KYC Details (Email and Mobile Number) Registered with KRA”. */
export const kycProcess = {
  intro: [
    "KYC is a one-time exercise while dealing in securities markets. Once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund, etc.), you do not need to undergo the same process again when approaching another intermediary.",
    "In case of any change in KYC details, please submit a change request form along with the supporting documents.",
  ],
  regulation:
    "As per the latest SEBI circular SEBI/HO/MIRSD/FATF/P/CIR/2023/0144 dated August 11, 2023, KYC Registration Agencies (KRA) are responsible for validating clients’ KYC details as per their records.",
  impact: [
    "Clients shall not be allowed to trade on any exchange or manage their open positions until they comply with KYC requirements.",
    "Clients’ trading and demat accounts will remain deactivated until the KRA details are updated and validated.",
  ],
  mandatory:
    "As per SEBI guidelines, it is mandatory to verify your KYC details such as email ID and mobile number registered with the KRA (KYC Registration Agency).",
  updation: {
    text: "This is required when your KYC details are incorrect in the KRA portal. You need to furnish the following documents via email at fes@fesecurities.in. We will update your KRA details.",
    documents: ["Duly filled and signed KRA form with photo", "Self-attested copy of PAN card", "Self-attested copy of Aadhaar card"],
    after: "Once we receive the above documents, we shall update our records.",
  },
  validation:
    "After processing your request, we will inform KRA to update their records. Once updated, you will receive an SMS to your registered mobile number and an email to your registered email ID for validation. Check your spam, trash, or deleted folder if you do not find the email.",
  findKra: [
    "Visit cvlkra.com",
    "Click on the “KYC Inquiry” section",
    "Enter your PAN and captcha details",
    "Click ‘Submit’ to fetch your status",
    "Refer to the ‘KRA’ column to find out the name of your KRA",
  ],
  findKraAfter: "Once you identify your KRA, visit their respective website and follow the instructions to verify your email ID and mobile number.",
  statuses: ["On Hold", "Registered", "Validated"],
  incorrect: [
    "Update your email ID and mobile number. When KRA updates your details, you will receive an email and SMS for validation. Your task is complete once you validate your email ID and mobile number.",
    "After validation, the process takes 5-7 working days to update your records and activate your trading account (if deactivated).",
  ],
} as const;

/** fesecurities.in/procedures-filing-a-complaint-status/ */
export const complaintProcedure = {
  intro:
    "How to file an online complaint against your Depository/ Trading Member. If you have complaint against your Depository/ Trading member – FE Securities Pvt. Ltd. – you may register your complaint through e-mail on one of the related email IDs.",
  exchanges:
    "If you have a complaint against your trading member and in case the trading member fails to provide a satisfactory resolution, you can raise an online complaint with the National Stock Exchange (NSE) online / BSE Ltd. online.",
  nicePlus:
    "NICE Plus, NSE’s online investor service portal, allows you to file a complaint against your broker or trading member. Complaints registered with the NSE are resolved within 15 days, failing which the complaint is referred to the exchange’s Investor Grievance Resolution Panel.",
  niceSteps: [
    { text: "Register through NICE Plus portal (click on New User)", href: "https://investorhelpline.nseindia.com/NICEPLUS/loadRegisterUser" },
    { text: "Login to NICE Plus portal through registered user id", href: "https://investorhelpline.nseindia.com/NICEPLUS/welcomeUser" },
    { text: "Click on ‘Add Complaints’ tab" },
    { text: "Fill in the required details in Complaint Form" },
    { text: "Click on ‘Submit’" },
    { text: "Verify the details entered in the complaint form. Click on ‘Confirm’ to register complaint" },
    { text: "Complaint registered. Unique reference no generated for the complaint" },
    { text: "View status of your complaint through Dashboard" },
  ],
  bse: [
    "Any investor having grievance against Trading Member can register complaint with BSE in respect of transactions executed on BSE in the prescribed Complaint form at the address mentioned below or to the nearest Regional Investor Service Centre of BSE along with necessary supporting documents. Kindly ensure that investor should also provide valid email id, mobile number and PAN.",
    "Investor can also lodge a complaint through email at the address mentioned below or through the facility provided on BSE’s website under Investor section “e-Complaint Registration”.",
  ],
  status:
    "If you have lodged any complaint against the us either for depository services or trading related issue, we will provide you the appropriate resolution as soon as possible, not more than 30 days. We will continuously be in touch with you via mail/registered mobile number during that period.",
} as const;

/** fesecurities.in/sebi-scores-complains/ */
export const scoresInfo = {
  intro:
    "Investors are requested to note that Securities and Exchange Board of India (SEBI) has introduced a centralized web-based complaints redress system known as SCORES (SEBI Complaints Redress System). Investors can lodge their complaints online through the SCORES portal.",
  registration: "Investors are required to register themselves on the SCORES portal for lodging complaints.",
  mandatory: ["Name of Investor", "PAN Number", "Address", "Mobile Number", "E-mail ID"],
  benefits: ["Effective Communication", "Speedy redressal of investor grievances"],
  advice:
    "Investors are advised to first take up their grievances with the concerned Depository Participant by lodging a complaint directly. If the complaint remains unresolved, the investor may escalate the matter through SCORES.",
} as const;

/** fesecurities.in/fes-client-bank-account-details/ */
export const clientBankIntro = {
  trading:
    "Investors are requested to note that FE Securities Pvt. Ltd. is permitted to receive/ pay money from/ to investor through designated bank accounts only named as client bank accounts. FE Securities Pvt. Ltd. is also required to disclose these client bank accounts to Stock Exchange. Hence, you are requested to use following client bank account only for the purpose of dealing in your trading account with us. The details of these client bank accounts are also displayed by Stock Exchanges on their website under “Know/Locate your Stock Broker”.",
  pms: "You are requested to use following bank account only for the purpose of dealing in Portfolio Management Services with us.",
} as const;

/** News & publications (posts on fesecurities.in). */
export const newsPosts = [
  {
    slug: "important-client-information",
    title: "Important Client Information",
    date: "23 October 2020",
    summary: "Attention investors: IFSC change after the Syndicate Bank amalgamation, margin by pledge, upfront margin and other client information.",
    href: "/news/important-client-information",
  },
  {
    slug: "margin-collection-guidelines",
    title: "Attention Investors: Revised guidelines on Margin Collection",
    date: "NSE Circular Ref. No. 53/2020, NSE/INSP/45565 dated 02/09/2020",
    summary: "Securities as margin only by pledge, OTP for pledges, 20% upfront margin in the cash market, and where to find the exchange FAQs.",
    href: "/news/margin-collection-guidelines",
  },
] as const;

export const marginCollectionPoints = [
  "Stock Brokers can accept securities as margin from clients only by way of pledge in the depository system w.e.f. September 1, 2020.",
  "Update your mobile number & email Id with your stock broker/depository participant and receive OTP directly from depository on your email id and/or mobile number to create pledge.",
  "Pay 20% upfront margin of the transaction value to trade in cash market segment.",
  "Investors may please refer to the Exchange’s Frequently Asked Questions (FAQs) issued vide circular reference NSE/INSP/45191 dated July 31, 2020 and NSE/INSP/45534 dated August 31, 2020 and other guidelines issued from time to time in this regard.",
  "Check your Securities /MF/ Bonds in the consolidated account statement issued by NSDL/CDSL every month.",
] as const;
