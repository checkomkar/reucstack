import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero not-found">
      <div className="wrap">
        <h1 className="display">This page does not exist</h1>
        <div className="page-hero-body">
          <p>The link may be old or mistyped. The home page and the guides are good places to pick up from.</p>
          <div className="btn-row">
            <Link href="/" className="btn btn-primary">Go to the home page</Link>
            <Link href="/blog" className="btn btn-line">Read the guides</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
