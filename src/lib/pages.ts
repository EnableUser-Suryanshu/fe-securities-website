/**
 * Every page of the site in one place: used by the menus, footer, sitemap and “related pages” cards.
 */
export type PageGroup = "company" | "products" | "pms" | "accounts" | "investors" | "legal";

export type PageInfo = {
  href: string;
  title: string;
  short: string;
  group: PageGroup;
  icon:
    | "building"
    | "phone"
    | "chart"
    | "derivatives"
    | "ipo"
    | "gold"
    | "vault"
    | "briefcase"
    | "file"
    | "scale"
    | "calendar"
    | "badge"
    | "percent"
    | "user"
    | "rocket"
    | "message"
    | "landmark"
    | "book"
    | "bell"
    | "id"
    | "bank"
    | "folder"
    | "lock"
    | "shield"
    | "news"
    | "mail";
};

export const pages: PageInfo[] = [
  // Company
  { href: "/about", title: "About us", short: "Our history, leadership and registrations", group: "company", icon: "building" },
  { href: "/contact", title: "Contact us", short: "Office, phone, email and escalation matrix", group: "company", icon: "phone" },
  { href: "/feedback", title: "Feedback", short: "Tell us how we are doing", group: "company", icon: "mail" },
  { href: "/news", title: "News & publications", short: "Client information and exchange circulars", group: "company", icon: "news" },

  // Products & services
  { href: "/services", title: "All products & services", short: "Everything we offer, at a glance", group: "products", icon: "chart" },
  { href: "/services/equities", title: "Trade / Invest in Equities", short: "Intraday, BTST or long-term investing on NSE and BSE", group: "products", icon: "chart" },
  { href: "/services/derivatives", title: "Trade in Equity Derivatives", short: "NSE Futures & Options segment", group: "products", icon: "derivatives" },
  { href: "/services/ipo", title: "IPO Applications", short: "Retail via UPI, HNI via ASBA", group: "products", icon: "ipo" },
  { href: "/services/sgb", title: "Sovereign Gold Bonds", short: "Government securities in grams of gold", group: "products", icon: "gold" },
  { href: "/services/depository", title: "Depository Services", short: "CDSL demat and record keeping", group: "products", icon: "vault" },

  // PMS
  { href: "/pms", title: "Portfolio Management Services", short: "SEBI registered PMS, INP000009269", group: "pms", icon: "briefcase" },
  { href: "/pms/disclosure-documents", title: "Disclosure documents", short: "PMS disclosure documents", group: "pms", icon: "file" },
  { href: "/pms/investor-charter", title: "Investor charter (Annexure A)", short: "Investor charter for PMS", group: "pms", icon: "scale" },
  { href: "/pms/investor-complaints", title: "Investor complaints (Annexure B)", short: "Monthly PMS complaint data", group: "pms", icon: "calendar" },
  { href: "/pms/accredited-investors", title: "Accredited investors (Annexure D)", short: "Accredited investor framework", group: "pms", icon: "badge" },
  { href: "/pms/fee-calculator", title: "Fee calculator", short: "See how fees affect a portfolio", group: "pms", icon: "percent" },

  // Accounts & trading
  { href: "/open-account", title: "Open an account", short: "Online or offline, documents and charges", group: "accounts", icon: "user" },
  { href: "/start-investing", title: "Start investing", short: "Web, mobile, desktop or call & trade", group: "accounts", icon: "rocket" },
  { href: "/client-bank-accounts", title: "Client bank accounts", short: "The only accounts to pay us through", group: "accounts", icon: "bank" },
  { href: "/kyc-validation", title: "KYC validation", short: "Verify your email and mobile with your KRA", group: "accounts", icon: "id" },

  // Investors
  { href: "/investor-information", title: "Investor information hub", short: "Everything for investors in one place", group: "investors", icon: "landmark" },
  { href: "/investor-charter", title: "Investor charter", short: "Stock broker and depository participant", group: "investors", icon: "scale" },
  { href: "/investor-complaints", title: "Investor complaints", short: "Monthly complaint data since 2023", group: "investors", icon: "calendar" },
  { href: "/grievance-redressal", title: "Filing a complaint", short: "Procedure and status of complaints", group: "investors", icon: "message" },
  { href: "/sebi-scores", title: "SEBI SCORES", short: "SEBI’s complaints redress system", group: "investors", icon: "shield" },
  { href: "/advisory", title: "Advisory for investors", short: "Eight points every investor should know", group: "investors", icon: "book" },
  { href: "/notices", title: "Notices", short: "Important client information", group: "investors", icon: "bell" },
  { href: "/links", title: "Links & downloads", short: "Forms, policies and regulator links", group: "investors", icon: "folder" },

  // Legal
  { href: "/disclaimer", title: "Disclaimer", short: "Terms for using this website", group: "legal", icon: "file" },
  { href: "/disclosure", title: "Disclosure", short: "Positions and pro-trading declaration", group: "legal", icon: "file" },
  { href: "/privacy-policy", title: "Privacy policy", short: "How we protect your data", group: "legal", icon: "lock" },
  { href: "/terms-of-use", title: "Terms of use", short: "Terms for your account and this website", group: "legal", icon: "file" },
  { href: "/website-policy", title: "Website policy", short: "Exchange-mandated website disclosures", group: "legal", icon: "file" },
];

export const pageByHref = (href: string) => pages.find((p) => p.href === href);
export const pagesIn = (group: PageGroup) => pages.filter((p) => p.group === group);
