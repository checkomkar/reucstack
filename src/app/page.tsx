import Link from "next/link";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import EvidenceScene from "@/components/home/EvidenceScene";
import RolePicker from "@/components/home/RolePicker";
import Pipeline from "@/components/motion/Pipeline";
import { formatPrice, homeFaqs, pageMeta, plans, services, steps } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interview outsourcing for hiring teams | ReucStack",
  absoluteTitle: true,
  description: "ReucStack runs structured technical, soft skills and role-based interviews for your candidates and sends you a scored report. From $50 per interview, first two free.",
  path: "/",
});

const [technical, soft, role] = services;

export default function Home() {
  return (
    <>
      <section className="hero" data-hero>
        <div className="wrap hero-copy" data-parallax="-0.12">
          <h1 className="display">
            <span className="line"><span>We run your interviews.</span></span>{" "}
            <span className="line"><span>You make the hire.</span></span>
          </h1>
          <div className="hero-side">
            <p>
              ReucStack is an interview outsourcing service. We hold structured technical, soft skills and role-based
              interviews with your candidates, then send you a scored report.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-primary">Get 2 free interviews</Link>
              <a href="#sample-report" className="btn btn-line">See a sample report</a>
            </div>
          </div>
        </div>
        <Pipeline />
      </section>

      <EvidenceScene />

      <section className="section section-white definition" aria-labelledby="what-title">
        <div className="wrap">
          <h2 id="what-title" className="h3">What is interview outsourcing?</h2>
          <p className="statement" data-fill>
            Interview outsourcing means an outside team runs some of your candidate interviews for you. They ask
            structured questions, score each answer and send back a written report. You still choose who to hire.
          </p>
          <div className="split">
            <div>
              <h3>What we take on</h3>
              <ul className="ticks">
                <li>Turning the job description into an interview plan</li>
                <li>Meeting every candidate and asking the same core questions</li>
                <li>Scoring answers against an agreed scale</li>
                <li>Writing the report, with quotes for every score</li>
              </ul>
            </div>
            <div>
              <h3>What stays with you</h3>
              <ul className="ticks">
                <li>Finding and shortlisting candidates</li>
                <li>Deciding which skills matter most</li>
                <li>Your final round, if you want one</li>
                <li>The decision to hire</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="stack" aria-labelledby="services-title">
        <div className="wrap stack-head">
          <h2 id="services-title" className="h2">Three interviews, one scoring method</h2>
        </div>

        <article className="panel panel-sky" data-recede>
          <div className="panel-copy">
            <h3 className="h2">{technical.name}</h3>
            <p>{technical.short}</p>
            <Link href={`/services#${technical.id}`} className="link">What a technical interview covers</Link>
          </div>
          <figure className="code" data-parallax="0.12">
            <pre>
              <code>
                <span>def first_repeat(orders):</span>
                <span>    <mark>seen = set()</mark></span>
                <span>    for order in orders:</span>
                <span>        if order.id in seen:</span>
                <span>            return order</span>
                <span>        seen.add(order.id)</span>
              </code>
            </pre>
            <figcaption>Interviewer note: chose a set over nested loops and explained the memory cost before typing.</figcaption>
          </figure>
        </article>

        <article className="panel panel-white" data-recede>
          <div className="panel-copy">
            <h3 className="h2">{soft.name}</h3>
            <p>{soft.short}</p>
            <Link href={`/services#${soft.id}`} className="link">What a soft skills assessment covers</Link>
          </div>
          <ol className="ladder" data-parallax="0.12">
            <li>Tell me about a deadline you missed.</li>
            <li>What did you tell the client, and when?</li>
            <li>What was your part in it, and what was the team&apos;s?</li>
            <li>What do you do differently now?</li>
          </ol>
        </article>

        <article className="panel panel-blue" data-recede>
          <div className="panel-copy">
            <h3 className="h2">{role.name}</h3>
            <p>{role.short} Pick a role to see an example.</p>
            <Link href={`/services#${role.id}`} className="link">What a role-based evaluation covers</Link>
          </div>
          <RolePicker />
        </article>
      </section>

      <section className="section process" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title" className="h2">From job description to decision</h2>
          <div className="process-track">
            <span className="process-line" aria-hidden="true"><span data-draw /></span>
            <ol>
              {steps.map((s) => (
                <li key={s.title}>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="price-title">
        <div className="wrap price-teaser">
          <div>
            <h2 id="price-title" className="h2">Pay per interview</h2>
            <p>No monthly fee and no setup fee. Your first two interviews are free.</p>
            <Link href="/pricing" className="link">Compare the plans</Link>
          </div>
          <ul>
            {plans.map((p) => (
              <li key={p.name}>
                <strong>{p.name}</strong>
                <span>{p.fit}</span>
                <b>{formatPrice(p, "USD")}<small>{formatPrice(p, "INR")} in India</small></b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq title="Questions hiring teams ask" items={homeFaqs} />
      <Cta />
    </>
  );
}
