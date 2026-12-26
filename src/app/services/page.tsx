import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { servicesSchema } from "@/lib/schema";
import { pageMeta, services } from "@/lib/site";

export const metadata = pageMeta({
  title: "Technical, soft skills and role-based interviews",
  description: "Outsourced technical interviews, soft skills assessments and role-based evaluations. See what each interview covers and which stacks and roles we interview for.",
  path: "/services",
});

export default function Services() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <PageHero title="Interviews we run for you" crumbs={[["Services", "/services"]]}>
        <p>Choose one type or combine them. Every candidate for a role gets the same core questions and the same scoring scale.</p>
        <ul className="jump">
          {services.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.name}</a></li>)}
        </ul>
      </PageHero>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`section ${i % 2 ? "section-white" : ""}`} aria-labelledby={`${s.id}-title`}>
          <div className="wrap service">
            <div className="service-head">
              <h2 id={`${s.id}-title`} className="h2">{s.name}</h2>
              <p className="lead">{s.answer}</p>
            </div>
            <div className="service-body">
              <dl>
                {s.covers.map(([term, text]) => (
                  <div key={term}><dt>{term}</dt><dd>{text}</dd></div>
                ))}
              </dl>
              <div className="service-list">
                <h3>{s.listTitle}</h3>
                <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>
      ))}
      <Cta />
    </>
  );
}
