import Link from "next/link";
import Pipeline from "./motion/Pipeline";

export default function Cta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap">
        <h2 id="cta-title" className="display">Send us two candidates. The first two interviews are free.</h2>
        <Link href="/contact" className="btn btn-primary">Get 2 free interviews</Link>
      </div>
      <Pipeline />
    </section>
  );
}
