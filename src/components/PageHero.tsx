import type { ReactNode } from "react";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export default function PageHero({ title, crumbs, children }: { title: string; crumbs: [string, string][]; children: ReactNode }) {
  return (
    <header className="page-hero" data-hero>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <div className="page-hero-bars" data-parallax="-0.18" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <h1 className="display"><span className="rise">{title}</span></h1>
        <div className="page-hero-body">{children}</div>
      </div>
    </header>
  );
}
