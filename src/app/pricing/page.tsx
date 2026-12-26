import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Plans from "@/components/pricing/Plans";
import { pricingSchema } from "@/lib/schema";
import { pageMeta, pricingFaqs } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interview outsourcing pricing: from $50 per interview",
  description: "Outsourced interviews cost $50, $80 or $120 each (₹3,000, ₹5,000 or ₹7,500 in India). No monthly fees. Your first two interviews are free.",
  path: "/pricing",
});

export default function Pricing() {
  return (
    <>
      <JsonLd data={pricingSchema} />
      <PageHero title="Pay for interviews, not a subscription" crumbs={[["Pricing", "/pricing"]]}>
        <p>An outsourced interview with ReucStack costs $50, $80 or $120, depending on length and depth. There is no monthly fee, and the first two are free.</p>
      </PageHero>
      <Plans />
      <Faq title="Pricing questions" items={pricingFaqs} />
      <Cta />
    </>
  );
}
