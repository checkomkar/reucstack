import Link from "next/link";
import { nav, services, site } from "@/lib/site";
import CookieSettings from "../analytics/CookieSettings";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo />
          <p>Interview outsourcing for hiring teams. Based in {site.city}, working with companies anywhere.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <ul>{services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`}>{s.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            {nav.slice(1).map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <address>
          <h2>Contact</h2>
          <ul>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li>{site.city}, {site.country}</li>
          </ul>
        </address>
      </div>
      <div className="wrap footer-legal"><p>© {new Date().getFullYear()} ReucStack</p><CookieSettings /></div>
    </footer>
  );
}
