/**
 * The two account-opening pages of the official website, word for word:
 * fesecurities.in/a-c-opening-procedure/ and fesecurities.in/procedure-account-opening/
 */
import type { Block } from "./types";
import { contact } from "../site";

export const acOpeningProcedure: Block[] = [
  {
    "type": "h3",
    "text": "How to Open a Demat and Trading Account Online with FE Securities Pvt. Ltd."
  },
  {
    "type": "h3",
    "text": "Required Documents:"
  },
  {
    "type": "ul",
    "items": [
      "PAN Card – Self-attested copy with signature under “Applicant Signature.”",
      "Signature Proof – Scanned copy of signature in black or blue ballpoint/ink pen (no markers).",
      "Aadhaar Card – Submit a masked Aadhaar (first 8 digits blacked out, only the last 4 digits visible). Download from myaadhaar.uidai.gov.in by selecting the “Masked Aadhaar” option.",
      "Mobile Number – Must be linked to Aadhaar.",
      "Bank Proof – Any one of the following: Personalized cancelled cheque with printed name.",
      "Bank statement or passbook with visible bank account details, logo, MICR, and IFSC code.",
      "Income Proof (For F&O Trading) – Any one of: Bank statement (last 6 months) with an average balance > Rs. 10,000.",
      "Salary slip (monthly income > Rs. 15,000).",
      "ITR acknowledgment (annual income > Rs. 1,20,000).",
      "Form 16 (annual income > Rs. 1,20,000).",
      "Net worth certificate (> Rs. 10,00,000).",
      "Demat holdings statement (value > Rs. 10,000)."
    ]
  },
  {
    "type": "h3",
    "text": "Important Notes:"
  },
  {
    "type": "ul",
    "items": [
      "PAN must be linked with Aadhaar, and it may take up to 7 days to update in IT records.",
      "Visit ekyc.fesecurities.in to complete the e-sign process and follow the instructions provided."
    ]
  },
  {
    "type": "h3",
    "text": "Required Documents (Offline Process):"
  },
  {
    "type": "ul",
    "items": [
      "Application Form – Download from fesecurities.in.",
      "Passport-size Photo – Affix and sign across the equity and derivatives forms.",
      "PAN Card – Self-attested copy with applicant signature.",
      "Address Proof (Self-attested) – Any one of: Driving license, Voter ID, Passport, or Aadhaar (masked).",
      "Bank Proof – Same options as online process.",
      "Income Proof (For F&O Trading) – Same options as online process."
    ]
  },
  {
    "type": "h3",
    "text": "Additional Steps:"
  },
  {
    "type": "ul",
    "items": [
      "In-Person Verification (IPV): Mandatory verification via webcam or physical presence.",
      "Submit forms and soft copies via email at fes@fesecurities.in for review before couriering hard copies."
    ]
  },
  {
    "type": "h3",
    "text": "Demat Account Charges:"
  },
  {
    "type": "ul",
    "items": [
      "Account opening – Nil",
      "Individual CDSL Demat Account – Rs. 250 + GST annual maintenance",
      "Corporate CDSL Demat Account – Rs. 750 + GST annual maintenance",
      "Trading Account – No charges"
    ]
  },
  {
    "type": "h3",
    "text": "Courier Address:"
  },
  {
    "type": "p",
    "text": "FE SECURITIES PVT LTD 814 Arunachal Building, 19 Barakhamba Road, New Delhi – 110001"
  },
  {
    "type": "h3",
    "text": "Contact for Support:"
  },
  {
    "type": "p",
    "text": `Phone: 011-23350670 / ${contact.mobileDigits}`
  }
];

export const procedureForAccountOpening: Block[] = [
  {
    "type": "p",
    "text": "How to open Demat and Trading account online with FE Securities Pvt. Ltd."
  },
  {
    "type": "p",
    "text": "An individual demat and trading account can be opened online if the mobile number is linked to the Aadhaar."
  },
  {
    "type": "p",
    "text": "As per the regulations, new accounts cannot be opened if the PAN is not linked with Aadhar. Even if Aadhar is successfully linked with PAN, it must still be updated in the IT records, which can take up to 7 working days. To learn more, see How to link PAN with Aadhaar?"
  },
  {
    "type": "p",
    "text": "To open an account, visit https://kyc.meon.co.in/fesecurities/signup follow the on-screen instructions and complete the e-sign. To open an online account, the following documents are required:"
  },
  {
    "type": "ul",
    "items": [
      "Self-attested copy of the PAN with the signature under Applicant signature.",
      "A scanned copy of the signature. The signature must be with a black or blue ballpoint or ink pen. Markers or sketch pens are not allowed."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Aadhaar card. Ensure a masked Aadhaar is submitted, i.e., black out the first 8 digits of the Aadhaar number. Only the last four digits should be visible. To download a masked Aadhaar online, visit myaadhaar.uidai.gov.in/ and tick the Do you want a masked Aadhaar? option while downloading Aadhaar."
    ]
  },
  {
    "type": "ul",
    "items": [
      "A mobile number linked to the Aadhaar."
    ]
  },
  {
    "type": "ul",
    "items": [
      "A bank proof in the client’s name. The bank proof can be one of the following: A personalised cancelled cheque with the name printed on it, bank statement, bank passbook copy with the bank account number, bank logo, seal, MICR, and IFSC code clearly visible."
    ]
  },
  {
    "type": "ul",
    "items": [
      "An income proof, if a client wants to trade in F&O. The income proof can be one of the following:"
    ]
  },
  {
    "type": "ul",
    "items": [
      "Bank statement with the bank logo and seal for the last six months with an average balance of more than ₹10,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "The latest salary slip with gross monthly income exceeding ₹15,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "ITR acknowledgement with gross annual income exceeding ₹1,20,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Form 16 with gross annual income exceeding ₹1,20,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Certificate of net worth more than ₹10,00,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Statement of demat holdings with current holdings value exceeding ₹10,000."
    ]
  },
  {
    "type": "p",
    "text": "How to open Demat and Trading account Offline with FE Securities Pvt. Ltd."
  },
  {
    "type": "ul",
    "items": [
      "As per the regulations, new accounts cannot be opened if the PAN is not linked with Aadhar. Even if Aadhar is successfully linked with PAN, it must still be updated in the IT records, which can take up to 7 working days."
    ]
  },
  {
    "type": "p",
    "text": "To open an offline account, the following documents are required:"
  },
  {
    "type": "p",
    "text": "Application form"
  },
  {
    "type": "ul",
    "items": [
      "Equity trading and demat account form you may download the form by clicking the link (https://www.fesecurities.in/links/)."
    ]
  },
  {
    "type": "ul",
    "items": [
      "DDPI, optional (stamp paper). Submitting DDPI is optional."
    ]
  },
  {
    "type": "p",
    "text": "Supporting Documents"
  },
  {
    "type": "ul",
    "items": [
      "A passport-size photograph to affix and sign across on the equity and Derivatives applications."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Self-attested copy of the PAN with the signature under Applicant signature.",
      "Self-attested address proof. Any one of the following documents: Driving licence, voter ID, passport, Aadhaar card. If Aadhaar is being submitted as proof, ensure that a masked Aadhaar is submitted, i.e., black out the first 8 digits of the Aadhaar number. Only the last four digits should be visible. To download a masked Aadhaar online,"
    ]
  },
  {
    "type": "p",
    "text": "visit myaadhaar.uidai.gov.in/ and tick the Do you want a masked Aadhaar? option while downloading Aadhaar."
  },
  {
    "type": "ul",
    "items": [
      "A bank account proof in the client’s name. The bank proof can be one of the following: A personalised cancelled cheque with the name printed on it, bank statement, bank passbook copy with the bank account number, bank logo, seal, MICR, and IFSC code clearly visible."
    ]
  },
  {
    "type": "ul",
    "items": [
      "An income proof to trade in F&O. The income proof can be one of the following:",
      "Bank statement for the last six months with an average balance of more than ₹10,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "The latest salary slip with gross monthly income exceeding ₹15,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "ITR acknowledgement with gross annual income exceeding ₹1,20,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Form 16 with gross annual income exceeding ₹1,20,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Certificate of net worth more than ₹10,00,000."
    ]
  },
  {
    "type": "ul",
    "items": [
      "Statement of demat holdings with current holdings value exceeding ₹10,000."
    ]
  },
  {
    "type": "p",
    "text": "In-person Verification (IPV)"
  },
  {
    "type": "p",
    "text": "As part of the mandatory In-Person Verification (IPV) requirement for all brokers, Webcam or a physical verification is required. See What is In-Person Verification (IPV), and why is it required?"
  },
  {
    "type": "p",
    "text": `Need help? Call FE Securities new account opening desk at 011 23350670 / 011 23350670/ ${contact.mobileDigits}`
  },
  {
    "type": "p",
    "text": "Once all the documents are ready, e-mail the soft copy of all the forms to fes@fesecurities.in. The forms will be reviewed in case any corrections are required you will be informed. After the forms are reviewed, courier the documents and a cheque in favour of FE Securities Pvt. Ltd for the following amount:"
  },
  {
    "type": "ul",
    "items": [
      "Individual CDSL Demat Account annual maintenance charges ₹250 + GST"
    ]
  },
  {
    "type": "ul",
    "items": [
      "Corporate CDSL Demat Account annual maintenance charges ₹750 + GST"
    ]
  },
  {
    "type": "ul",
    "items": [
      "Trading account opening zero cost"
    ]
  },
  {
    "type": "p",
    "text": "Courier all the documents to: FE SECURITIES PVT LTD 814 Arunachal Building 19 Barakhamba Road"
  },
  {
    "type": "p",
    "text": "New Delhi-110001"
  }
];
