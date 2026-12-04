import type { Metadata } from "next";
import { ServiceDetail, WaysToTrade } from "@/components/services/ServiceDetail";
import { Block } from "@/components/content/Blocks";

export const metadata: Metadata = {
  title: "Trade / Invest in Equities",
  description: "Trade or invest in equities on the NSE and BSE with FE Securities: intraday, BTST or long-term, on the web, mobile, Windows desktop or by phone.",
  alternates: { canonical: "/services/equities" },
};

export default function EquitiesPage() {
  return (
    <ServiceDetail
      id="equities"
      title="Trade / Invest in"
      accent="Equities"
      visual="bars"
      facts={[
        { label: "NSE Capital Market", value: "Since 8 Aug 1995" },
        { label: "BSE Capital Market", value: "Since 22 Sep 2005" },
        { label: "Ways to trade", value: <span className="num">4</span> },
      ]}
      related={["/services/derivatives", "/start-investing", "/open-account", "/services/ipo"]}
    >
      <Block
        id="ways"
        title="Choose how you"
        accent="trade or invest"
        description="We at FE Securities want you to have the power in your hands to decide how you want to trade or invest by giving you all the possible options that exist to choose from."
      >
        <WaysToTrade />
      </Block>
    </ServiceDetail>
  );
}
