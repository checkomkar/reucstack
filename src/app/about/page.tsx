import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "About ReucStack and how we interview",
  description: "ReucStack is a Mumbai-based interview outsourcing service. Read the principles behind our structured, evidence-based candidate interviews.",
  path: "/about",
});

const principles = [
  ["Same questions, same scale", "Candidates for a role get the same core questions, and the scoring scale is written before the first interview. That is what makes two candidates comparable."],
  ["No score without evidence", "If an interviewer cannot point to something the candidate said or did, the score does not go in the report."],
  ["People interview people", "A person who knows the field leads every conversation. They can follow an unexpected answer in a way a fixed test cannot."],
  ["Respect for the candidate", "Candidates know the format in advance, get time for their own questions and are treated the way you would treat them yourself."],
  ["Confidential by default", "Candidate details, recordings and reports are shared with your team and nobody else."],
];

export default function About() {
  return (
    <>
      <PageHero title="Hiring teams need more good interviews than they have time for" crumbs={[["About", "/about"]]}>
        <p>ReucStack is an interview outsourcing service based in Mumbai. We hold the interviews, so your engineers and managers can get on with their work.</p>
      </PageHero>

      <section className="section section-white" aria-labelledby="why-title">
        <div className="wrap">
          <h2 id="why-title" className="h3">Why we do this</h2>
          <p className="statement" data-fill>
            Most interviews are squeezed between meetings and scored from memory. Good people get missed that way. We
            think every candidate deserves a prepared interviewer, and every hiring manager deserves to see the reasoning.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="principles-title">
        <div className="wrap principles">
          <h2 id="principles-title" className="h2">How we interview</h2>
          <dl>
            {principles.map(([term, text]) => (
              <div key={term}><dt className="h3">{term}</dt><dd>{text}</dd></div>
            ))}
          </dl>
        </div>
      </section>
      <Cta />
    </>
  );
}
