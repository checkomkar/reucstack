import JsonLd from "./JsonLd";
import { faqSchema } from "@/lib/schema";
import type { Faq as FaqItem } from "@/lib/site";

export default function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <JsonLd data={faqSchema(items)} />
      <div className="wrap faq">
        <h2 id="faq-title" className="h2">{title}</h2>
        <div>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><h3>{f.q}</h3></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
