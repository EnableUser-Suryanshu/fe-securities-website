import type { Metadata } from "next";
import { ServiceDetail, OptionsPrecautions, WaysToTrade } from "@/components/services/ServiceDetail";
import { Block, CheckGrid } from "@/components/content/Blocks";
import { accountOpening } from "@/lib/services";

export const metadata: Metadata = {
  title: "Trade in Equity Derivatives",
  description: "Trade equity futures and options on the NSE F&O segment with FE Securities, licensed broker for NSE F&O since 2006.",
  alternates: { canonical: "/services/derivatives" },
};

export default function DerivativesPage() {
  return (
    <ServiceDetail
      id="derivatives"
      title="Trade in Equity"
      accent="Derivatives"
      visual="candles"
      facts={[
        { label: "NSE F&O (SCM)", value: "Since 29 Mar 2006" },
        { label: "To activate F&O", value: "Income proof" },
        { label: "Ways to trade", value: <span className="num">4</span> },
      ]}
      related={["/services/equities", "/open-account", "/start-investing", "/advisory"]}
    >
      <OptionsPrecautions />
      <Block id="income" title="Income proof for" accent="F&O trading" description="Any one of the following is required to activate the derivatives segment.">
        <CheckGrid items={accountOpening.incomeProof} cols={3} />
      </Block>
      <Block id="ways" title="Choose how you" accent="trade">
        <WaysToTrade />
      </Block>
    </ServiceDetail>
  );
}
