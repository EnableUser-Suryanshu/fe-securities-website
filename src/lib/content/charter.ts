/**
 * Investor Charter, as published at fesecurities.in/investor-charter/
 * (stock brokers and depository participant).
 */
import { links } from "@/lib/site";

export const brokerVision =
  "To follow highest standards of ethics and compliances while facilitating the trading by clients in securities in a fair and transparent manner, so as to contribute in creation of wealth for investors.";

export const brokerMission = [
  "To provide high quality and dependable service through innovation, capacity enhancement and use of technology.",
  "To establish and maintain a relationship of trust and ethics with the investors.",
  "To observe highest standard of compliances and transparency service.",
  "To always keep ‘protection of investors’ interest’ as goal while providing service.",
  "To ensure confidentiality of information shared by investors unless such information is required to be provided in furtherance of discharging legal obligations or investors have provided specific consent to share such information.",
] as const;

export const brokerServices = [
  "Execution of trades on behalf of investors.",
  "Issuance of Contract Notes.",
  "Issuance of intimations regarding margin due payments.",
  "Facilitate execution of early pay-in obligation instructions.",
  "Issuance of retention statement of funds at the time of settlement.",
  "Risk management systems to mitigate operational and market risk.",
  "Facilitate client profile changes in the system as instructed by the client.",
  "Information sharing with the client w.r.t. relevant Market Infrastructure Institutions (MII) circulars.",
  "Provide a copy of Rights & Obligations document to the client.",
  "Communicating Most Important Terms and Conditions (MITC) to the client.",
  "Redressal of investor’s grievances.",
] as const;

export const brokerDosDonts: { dos: string; donts: string }[] = [
  { dos: "Read all documents and conditions being agreed before signing the account opening form.", donts: "Do not deal with unregistered stock broker." },
  { dos: "Receive a copy of KYC, copy of account opening documents and Unique Client Code.", donts: "Do not forget to strike off blanks in your account opening and KYC." },
  { dos: "Read the product / operational framework / timelines related to various Trading and Clearing & Settlement processes.", donts: "Do not submit an incomplete account opening and KYC form." },
  { dos: "Receive all information about brokerage, fees and other charges levied.", donts: "Do not forget to inform any change in information linked to trading account and obtain confirmation of updation in the system." },
  {
    dos: "Register your mobile number and email ID in your trading, demat and bank accounts to get regular alerts on your transactions.",
    donts: "Do not transfer funds, for the purposes of trading to anyone other than a stock broker. No payment should be made in name of employee of stock broker.",
  },
  {
    dos: "If executed, receive a copy of Power of Attorney. However, Power of Attorney is not a mandatory requirement as per SEBI / Stock Exchanges. Before granting Power of Attorney, carefully examine the scope and implications of powers being granted.",
    donts: "Do not ignore any emails / SMSs received with regards to trades done, from the Stock Exchange and raise a concern, if discrepancy is observed.",
  },
  {
    dos: "Receive contract notes for trades executed, showing transaction price, brokerage, GST and STT etc. as applicable, separately, within 24 hours of execution of trades.",
    donts: "Do not ignore any emails / SMSs received with regards to trades done, from the Stock Exchange and raise a concern, if discrepancy is observed.",
  },
  { dos: "Receive funds and securities / commodities on time within 24 hours from pay-out.", donts: "Do not share trading password." },
  {
    dos: "Verify details of trades, contract notes and statement of account and approach relevant authority for any discrepancies. Verify trade details on the Exchange websites from the trade verification facility provided by the Exchanges.",
    donts: "Do not fall prey to fixed / guaranteed returns schemes.",
  },
  {
    dos: "Receive statement of accounts periodically. If opted for running account settlement, account has to be settled by the stock broker as per the option given by the client (30 or 90 days).",
    donts: "Do not fall prey to fraudsters sending emails and SMSs luring to trade in stocks / securities promising huge profits.",
  },
  {
    dos: "In case of any grievances, approach stock broker or Stock Exchange or SEBI for getting the same resolved within prescribed timelines.",
    donts: "Do not follow herd mentality for investments. Seek expert and professional advice for your investments.",
  },
];

export const brokerGrievanceLevels = [
  {
    level: "Level 1",
    text: "Approach the Stock Broker at the designated Investor Grievance e-mail ID of the stock broker. The Stock Broker will strive to redress the grievance immediately, but not later than 30 days of the receipt of the grievance.",
  },
  { level: "Level 2", text: "Approach the Stock Exchange using the grievance mechanism mentioned at the website of the respective exchange." },
  {
    level: "Level 3",
    text: "The complaint not redressed at Stock Broker / Stock Exchange level, may be lodged with SEBI on SCORES (a web based centralized grievance redressal system of SEBI).",
  },
] as const;

export const exchangeComplaintTimelines = [
  { activity: "Receipt of Complaint", timeline: "Day of complaint (C Day)." },
  { activity: "Additional information sought from the investor, if any, and provisionally forwarded to stock broker.", timeline: "C + 7 Working days." },
  { activity: "Registration of the complaint and forwarding to the stock broker.", timeline: "C+8 Working Days i.e. T day." },
  { activity: "Amicable Resolution.", timeline: "T+15 Working Days." },
  { activity: "Refer to Grievance Redressal Committee (GRC), in case of no amicable resolution.", timeline: "T+16 Working Days." },
  { activity: "Complete resolution process post GRC.", timeline: "T + 30 Working Days." },
  { activity: "In case where the GRC Member requires additional information, GRC order shall be completed within.", timeline: "T + 45 Working Days." },
  {
    activity: "Implementation of GRC Order.",
    timeline:
      "On receipt of GRC Order, if the order is in favour of the investor, debit the funds of the stock broker. Order for debit is issued immediately or as per the directions given in GRC order.",
  },
  { activity: "In case the stock broker is aggrieved by the GRC order, will provide intention to avail arbitration", timeline: "Within 7 days from receipt of order" },
  {
    activity: "If intention from stock broker is received and the GRC order amount is upto Rs.20 lakhs",
    timeline:
      "Investor is eligible for interim relief from Investor Protection Fund (IPF). The interim relief will be 50% of the GRC order amount or Rs.2 lakhs whichever is less. The same shall be provided after obtaining an Undertaking from the investor.",
  },
  { activity: "Stock Broker shall file for arbitration", timeline: "Within 6 months from the date of GRC recommendation" },
  {
    activity: "In case the stock broker does not file for arbitration within 6 months",
    timeline: "The GRC order amount shall be released to the investor after adjusting the amount released as interim relief, if any.",
  },
] as const;

export const defaultSteps = [
  "Circular is issued to inform about declaration of Stock Broker as Defaulter.",
  "Information of defaulter stock broker is disseminated on Stock Exchange website.",
  "Public Notice is issued informing declaration of a stock broker as defaulter and inviting claims within specified period.",
  "Intimation to clients of defaulter stock brokers via emails and SMS for facilitating lodging of claims within the specified period.",
] as const;

export const defaultInfo = [
  "Norms for eligibility of claims for compensation from IPF.",
  "Claim form for lodging claim against defaulter stock broker.",
  "FAQ on processing of investors’ claims against Defaulter stock broker.",
  "Provision to check online status of client’s claim.",
] as const;

/* ------------------------------------------------------------------ */
/* Depository participant                                              */
/* ------------------------------------------------------------------ */

export const dpVision =
  "Towards making Indian Securities Market – Transparent, Efficient, & Investor friendly by providing safe, reliable, transparent and trusted record keeping platform for investors to hold and transfer securities in dematerialized form.";

export const dpMission = [
  "To hold securities of investors in dematerialised form and facilitate its transfer, while ensuring safekeeping of securities and protecting interest of investors.",
  "To provide timely and accurate information to investors with regard to their holding and transfer of securities held by them.",
  "To provide the highest standards of investor education, investor awareness and timely services so as to enhance Investor Protection and create awareness about Investor Rights.",
] as const;

export const dpBusiness =
  "A Depository is an organization which holds securities of investors in electronic form. Depositories provide services to various market participants – Exchanges, Clearing Corporations, Depository Participants (DPs), Issuers and Investors in both primary as well as secondary markets. The depository carries out its activities through its agents which are known as Depository Participants (DP).";

const NSDL_CHARTER = "https://nsdl.co.in/downloadables/pdf/Investor_Charter_link.pdf";

export const dpSpecialServices = [
  {
    title: "Value Added Services",
    text: "Depositories also provide value added services such as Basic Services Demat Account (BSDA), transposition cum dematerialization, linkages with Clearing System, and distribution of cash and non-cash corporate benefits (Bonus, Rights, IPOs etc.), stock lending, demat of NSC / KVP, demat of warehouse receipts etc.",
    links: [
      { label: "Basic Services Demat Account (BSDA)", href: "https://www.wealthdiscovery.in/static/Investor_Charter_link.pdf" },
      { label: "Depository Investor Charter, services and grievance mechanism (NSDL)", href: NSDL_CHARTER },
    ],
  },
  {
    title: "Consolidated Account Statement (CAS)",
    text: "CAS is issued 10 days from the end of the month (if there were transactions in the previous month) or half yearly (if no transactions).",
    links: [],
  },
  {
    title: "Digitalization of services provided by the depositories",
    text: "Depositories offer technology solutions and e-facilities to their demat account holders through DPs: e-account opening, online instructions for execution, e-DIS / Demat Gateway, e-CAS facility and miscellaneous services.",
    links: [{ label: "Depository Investor Charter, services and grievance mechanism (NSDL)", href: NSDL_CHARTER }],
  },
] as const;

export const dpGrievanceMechanism = [
  {
    title: "Investor Complaint / Grievances",
    points: [
      "Electronic mode: SCORES 2.0, a web based centralized grievance redressal system of SEBI, with a two level review for complaints against a DP (first review by the Designated Body, second review by SEBI).",
      "The respective Depository’s web portal dedicated for the filing of complaints.",
      "Emails to designated email IDs of the Depository: complaints@cdslindia.com.",
      "Offline mode: investors can send physical letters to CDSL at its registered office address.",
    ],
    links: [
      { label: "SEBI SCORES 2.0", href: links.scores },
      { label: "CDSL grievances", href: links.cdslGrievance },
    ],
  },
  {
    title: "Online Dispute Resolution (ODR) for conciliation and arbitration",
    points: [
      "If the Investor is not satisfied with the resolution provided by DP or other Market Participants, then the Investor has the option to file the complaint / grievance on the SMARTODR platform for its resolution through online conciliation or arbitration.",
    ],
    links: [{ label: "SMART ODR", href: links.odr }],
  },
  {
    title: "Steps in ODR for review, conciliation and arbitration",
    points: [
      "Investor to approach Market Participant for redressal of complaint.",
      "If investor is not satisfied with response of Market Participant, he/she can escalate the complaint on SEBI SCORES portal.",
      "Alternatively, the investor may also file a complaint on SMARTODR portal for its resolution through online conciliation and arbitration.",
      "Upon receipt of complaint on SMARTODR portal, the relevant MII will review the matter and endeavour to resolve the matter between the Market Participant and investor within 21 days.",
      "If the matter could not be amicably resolved, then the Investor may request the MII to refer the matter case for conciliation.",
      "During the conciliation process, the conciliator will endeavor for amicable settlement of the dispute within 21 days, which may be extended with 10 days by the conciliator.",
      "If the conciliation is unsuccessful, then the investor may request to refer the matter for arbitration.",
      "The arbitration process to be concluded by arbitrator(s) within 30 days, which is extendable by 30 days.",
    ],
    links: [],
  },
  {
    title: "Claim to be filed by Beneficial Owner",
    points: [
      "The Beneficial owner who suffered a loss due to the actions of Depository Participant (“DP”) / Central Depository Services (India) Limited (“CDSL”) needs to file their claim with DP / CDSL along with relevant documents including but not limited to: statement of claim; details of estimated loss (including calculation) and supporting documents; FIR copy (in case of alleged fraud and infidelity of employee); declaration stating that same relief has not been sought before any other fora.",
      "The hard copy of the claim is to be addressed to the CDSL Legal Team at the registered office of the Company and the soft copy is to be submitted to the Email ID claims@cdslindia.com.",
    ],
    links: [],
  },
] as const;

export const dpTermination = {
  circumstance:
    "Depositories to terminate the participation in case a participant no longer meets the eligibility criteria and/or any other grounds as mentioned in the bye laws like suspension of trading member by the Stock Exchanges. Participant surrenders the participation by its own wish.",
  timeline:
    "Client will have a right to transfer all its securities to any other Participant of its choice without any charges for the transfer within 30 days from the date of intimation by way of letter/email.",
};

export const dpCharterLinks = [
  { label: "CDSL List of Depository Participants", href: "https://www.cdslindia.com/DP/dplist.aspx" },
  // One link: the NSDL charter covers multi-level complaint resolution, dos and don’ts, and investors’ rights and responsibilities.
  { label: "Depository Investor Charter, services and grievance mechanism (NSDL)", href: NSDL_CHARTER },
  { label: "Code of Conduct for Depositories", href: "https://www.wealthdiscovery.in/static/codeofconductfordepositories.pdf" },
  { label: "Code of Conduct for Participants", href: "https://www.wealthdiscovery.in/static/codeofconductforparticipants.pdf" },
  { label: "CDSL IPF Policy", href: "https://www.cdslindia.com/downloads/Investors/FAQs/CDSL%20IPF%20Policy.pdf" },
  { label: "CDSL IPF Policy FAQ", href: "https://www.cdslindia.com/downloads/Investors/FAQs/CDSL%20IPF%20Policy%20FAQ.pdf" },
] as const;

/** Explanations shown in pop-ups on the official Investor Charter page. */
export const dpServiceDetails = [
  {
    title: "Basic Services Demat Account (BSDA)",
    text: "The facility of BSDA with limited services for eligible individuals was introduced with the objective of achieving wider financial inclusion and to encourage holding of demat accounts. No Annual Maintenance Charges (AMC) shall be levied, if the value of securities holding is upto Rs. 50,000. For value of holdings between Rs 50,001- 2,00,000, AMC not exceeding Rs 100 is chargeable. In case of debt securities, there are no AMC charges for holding value upto Rs 1,00,000 and a maximum of Rs 100 as AMC is chargeable for value of holdings between Rs 1,00,001 and Rs 2,00,000.",
  },
  {
    title: "Transposition cum dematerialization",
    text: "In case of transposition-cum-dematerialisation, client can get securities dematerialised in the same account if the names appearing on the certificates match with the names in which the account has been opened but are in a different order. The same may be done by submitting the security certificates along with the Transposition Form and Demat Request Form.",
  },
  {
    title: "Linkages with Clearing System",
    text: "For actual delivery of securities to the clearing system from the selling brokers and delivery of securities from the clearing system to the buying broker.",
  },
  {
    title: "E-account opening",
    text: "Account opening through digital mode, popularly known as “On-line Account opening”, wherein investor intending to open the demat account can visit DP website, fill in the required information, submit the required documents, conduct video IPV and demat account gets opened without visiting DPs office.",
  },
  {
    title: "Online instructions for execution",
    text: "Internet-enabled services like Speed-e (NSDL) & Easiest (CDSL) empower a demat account holder in managing his/her securities ‘anytime-anywhere’ in an efficient and convenient manner and submit instructions online without the need to use paper. These facilities allows Beneficial Owner (BO) to submit transfer instructions and pledge instructions including margin pledge from their demat account. The instruction facilities are also available on mobile applications through android, windows and IOS platforms.",
  },
  {
    title: "e-DIS / Demat Gateway",
    text: "Investors can give instructions for transfer of securities through e-DIS apart from physical DIS. Here, for on-market transfer of securities, investors need to provide settlement number along with the ISIN and quantity of securities being authorized for transfer. Client shall be required to authorize each e-DIS valid for a single settlement number / settlement date, by way of OTP and PIN/password, both generated at Depositories end. Necessary risk containment measures are being adopted by Depositories in this regard.",
  },
  {
    title: "e-CAS facility",
    text: "Consolidated Account Statements are available online and could also be accessed through mobile app to facilitate the investors to view their holdings in demat form.",
  },
  {
    title: "Miscellaneous services",
    text: "Transaction alerts through SMS, e-locker facilities, chatbots for instantaneously responding to investor queries etc. have also been developed.",
  },
] as const;

/** “Dos and Don’ts for Investor” pop-up (rights of a demat account holder). */
export const dpInvestorRights = [
  "Receive a copy of KYC, copy of account opening documents.",
  "No minimum balance is required to be maintained in a demat account.",
  "No charges are payable for opening of demat accounts.",
  "If executed, receive a copy of Power of Attorney. However, Power of Attorney is not a mandatory requirement as per SEBI / Stock Exchanges. You have the right to revoke any authorization given at any time.",
  "You can open more than one demat account in the same name with single DP/ multiple DPs.",
  "Receive statement of accounts periodically. In case of any discrepancies in statements, take up the same with the DP immediately. If the DP does not respond, take up the matter with the Depositories.",
  "Pledge and /or any other interest or encumbrance can be created on demat holdings.",
  "Right to give standing instructions with regard to the crediting of securities in demat account.",
  "Investor can exercise its right to freeze/defreeze his/her demat account or specific securities / specific quantity of securities in the account, maintained with the DP.",
  "In case of any grievances, Investor has right to approach Participant or Depository or SEBI for getting the same resolved within prescribed timelines.",
  "Every eligible investor shareholder has a right to cast its vote on various resolutions proposed by the companies for which Depositories have developed an internet based ‘e-Voting’ platform.",
  "Receive information about charges and fees. Any charges/tariff agreed upon shall not increase unless a notice in writing of not less than thirty days is given to the Investor.",
] as const;

/** “Complaint Resolution process at Depositories” chart from the official Investor Charter page. */
export const depositoryComplaintProcess = {
  image: "/documents/images/complaint-resolution-depositories.png",
  steps: [
    { title: "Complaint lodged with DP", text: "Through electronic mode or physical mode." },
    { title: "Grievance Redressal Committee (GRC)", text: "If there is no amicable resolution, the complaint is placed before the GRC." },
    { title: "Arbitration", text: "If the client is not satisfied with the GRC order: refer to arbitration (award in client’s favour)." },
    { title: "Appellate arbitration", text: "If the client is not satisfied with the arbitration award: refer to appellate arbitration (award in client’s favour)." },
    { title: "Court", text: "If the client is not satisfied with the appellate award: U/s 34 before Court." },
  ],
  simple: ["Have a grievance?", "Approach the Depository Participant (DP) where you hold your demat account.", "If the grievance is not resolved, approach your depository."],
  helplines: [
    { name: "NSDL", phones: ["1800 1020 990", "1800 224 430"], email: "relations@nsdl.co.in" },
    { name: "CDSL", phones: ["1800 22 5533"], email: "complaints@cdslindia.com" },
  ],
} as const;
