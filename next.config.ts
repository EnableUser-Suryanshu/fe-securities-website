import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Old fesecurities.in addresses keep working once this site replaces it.
  async redirects() {
    const map: [string, string][] = [
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
      ["/products", "/services"],
      ["/trade-invest-in-equities", "/services/equities"],
      ["/trade-in-equity-derivatives", "/services/derivatives"],
      ["/invest-globally", "/services"],
      ["/services/global", "/services"],
      ["/services/algo", "/services"],
      ["/depository-services", "/services/depository"],
      ["/portfolio-management-services-pms", "/pms"],
      ["/portfolio-management-services-pms/disclosure-documents", "/pms/disclosure-documents"],
      ["/portfolio-management-services-pms/annexure-a-investor-charter", "/pms/investor-charter"],
      ["/portfolio-management-services-pms/annexure-b-investor-complaints", "/pms/investor-complaints"],
      ["/portfolio-management-services-pms/annexure-d-accredited-investors", "/pms/accredited-investors"],
      ["/portfolio-management-services-pms/fee-calculator", "/pms/fee-calculator"],
      ["/open-an-account", "/open-account"],
      ["/a-c-opening-procedure", "/open-account"],
      ["/procedure-account-opening", "/open-account"],
      ["/advisory-for-investors", "/advisory"],
      ["/procedures-filing-a-complaint-status", "/grievance-redressal"],
      ["/sebi-scores-complains", "/sebi-scores"],
      ["/fes-client-bank-account-details", "/client-bank-accounts"],
      ["/privacy-policy-2", "/privacy-policy"],
      ["/news-publications", "/news"],
      ["/attention-investors-nse-circular-ref-no-53-2020-nse-insp-45565-dated-02-09-2020", "/news/important-client-information"],
      [
        "/attention-investors-revised-guidelines-on-margin-collection-nse-circular-ref-no-53-2020-nse-insp-45565-dated-02-09-2020",
        "/news/margin-collection-guidelines",
      ],
      [
        "/attention-investors-revised-guidelines-on-margin-collection-nse-circular-ref-no-53-2020-nse-insp-45565-dated-02-09-2020-2",
        "/news/margin-collection-guidelines",
      ],
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
