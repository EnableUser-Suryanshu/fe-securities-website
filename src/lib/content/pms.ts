/** Portfolio Management Services, as published at fesecurities.in/portfolio-management-services-pms/ */
import { DOCS } from "@/lib/site";

const WP = DOCS;

export const PMS_REG_NO = "INP000009269";

export const pmsIntro =
  "In financial services, PMS stands for Portfolio Management Services, a professional investment management service where skilled professionals manage clients’ portfolios, aiming to maximize returns while managing risk, often with personalized strategies.";

export const pmsHowItWorks = [
  {
    title: "Personalized strategies",
    text: "PMS providers offer customized investment strategies based on the investor’s risk tolerance, financial goals, and investment objectives.",
  },
  {
    title: "Professional management",
    text: "Experienced professionals manage the portfolio, making investment decisions, buying and selling securities, and monitoring performance.",
  },
  {
    title: "Discretionary vs. non-discretionary",
    text: "PMS can be discretionary (where the manager has the authority to make investment decisions without client approval) or non-discretionary (where the manager needs client approval for each transaction).",
  },
] as const;

export const pmsWhoFor = "PMS is often suitable for high-net-worth individuals (HNIs) or institutional investors who seek professional management.";

export const pmsAtFes =
  "We are now a SEBI registered Portfolio Management Services provider with SEBI Registration Number INP000009269. We offer discretionary portfolio management services catered towards unique investors who can be high net worth individuals or institutions. Our investments will primarily in listed Indian equities, we will be rolling this out soon, watch this space for more information.";

export const pmsDocuments = {
  disclosure: [
    { title: "PMS Disclosure Documents", note: "Updated November 2025", href: `${WP}/2025/11/PMS-Disclosure-documents.pdf` },
    { title: "PMS Disclosure Documents (copy linked from the main menu)", note: "November 2025", href: `${WP}/2025/11/PMS-Disclosure-documents-1.pdf` },
    { title: "Disclosure Documents PMS", note: "June 2025", href: `${WP}/2025/06/Disclosure-Documents-PMS.pdf` },
  ],
  charter: { title: "Annexure A – Investor Charter in respect of Portfolio Management Services", href: `${WP}/2025/06/Annexure-A-Investor-Charter-in-Respect-of-Portfolio-Management-Services.pdf` },
  accredited: { title: "Annexure D – Accredited Investor Framework", href: `${WP}/2025/06/Annexure-D-Accredited-Investor-Framework-1.pdf` },
  feeCalculator: { title: "Fee Calculator (Excel)", href: `${WP}/2025/06/Fee-Calculator.xlsx` },
} as const;

/**
 * Fee calculator: the generic SEBI illustration format published by FE Securities (Fee-Calculator.xlsx).
 * Defaults and the five-year scenario are the values in that file.
 */
export const feeCalculatorDefaults = {
  capital: 5_000_000, // a. Capital contribution (Rs.)
  managementFee: 1, // b. Management fee (% per annum)
  otherExpenses: 0.5, // c. Other expenses (% per annum)
  brokerage: 0.2, // d. Brokerage and transaction cost (% per annum)
  scenario: [20, 50, 0, -20, 45], // gain / (loss) per year, %
} as const;

export const feeCalculatorNote =
  "This is only a generic format for illustration, each portfolio manager can add numbers and method’s of calculation as per the terms and conditions of the PMS agreement and as permitted under SEBI regulations.";

export type FeeYear = {
  year: number;
  opening: number; // i
  gain: number; // ii
  gross: number; // iii
  average: number; // iv
  otherExpenses: number; // v (negative)
  brokerage: number; // vi (negative)
  managementFee: number; // vii (negative)
  totalCharges: number; // viii (negative)
  closing: number; // ix
  returnPct: number; // x
};

/** Implements the published formulas i–x year by year. Percent inputs are in percent (1 = 1%). */
export function computeFees(input: { capital: number; managementFee: number; otherExpenses: number; brokerage: number; scenario: readonly number[] }): FeeYear[] {
  const out: FeeYear[] = [];
  let opening = input.capital;
  input.scenario.forEach((pct, idx) => {
    const gain = opening * (pct / 100); // ii = i × scenario
    const gross = opening + gain; // iii = i + ii
    const average = (opening + gross) / 2; // iv = (i + iii) / 2
    const otherExpenses = -average * (input.otherExpenses / 100); // v = iv × c
    const brokerage = -average * (input.brokerage / 100); // vi = iv × d
    const managementFee = -(average + otherExpenses + brokerage) * (input.managementFee / 100); // vii = (iv + v + vi) × b
    const totalCharges = otherExpenses + brokerage + managementFee; // viii = v + vi + vii
    const closing = gross + totalCharges; // ix = iii + viii
    const returnPct = opening ? ((closing - opening) / opening) * 100 : 0; // x
    out.push({ year: idx + 1, opening, gain, gross, average, otherExpenses, brokerage, managementFee, totalCharges, closing, returnPct });
    opening = closing;
  });
  return out;
}
