import { plans, services, site, type Faq } from "./site";
import type { BlogPost } from "./blog-data";

const org = { "@id": `${site.url}/#organization` };

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      ...org,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.svg`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: site.email,
      telephone: "+919594552799",
      priceRange: "$50 to $120 per interview",
      address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
      areaServed: "Worldwide",
      knowsAbout: ["Interview outsourcing", "Interview as a service", "Technical interviews", "Structured interviews", "Behavioural interviews", "Candidate assessment"],
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, publisher: org, inLanguage: "en" },
  ],
};

export const faqSchema = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbSchema = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Home", "/"], ...items].map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${site.url}${path === "/" ? "" : path}`,
  })),
});

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": services.map((s) => ({
    "@type": "Service",
    "@id": `${site.url}/services#${s.id}`,
    name: s.name,
    description: s.answer,
    serviceType: "Interview outsourcing",
    provider: org,
    areaServed: "Worldwide",
  })),
};

export const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Outsourced candidate interviews",
  serviceType: "Interview outsourcing",
  provider: org,
  offers: plans.flatMap((p) =>
    (["USD", "INR"] as const).map((c) => ({
      "@type": "Offer",
      name: `${p.name} interview`,
      description: p.points.join(", "),
      url: `${site.url}/pricing`,
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price[c], priceCurrency: c, unitText: "interview" },
    })),
  ),
};

export const articleSchema = (post: BlogPost) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  description: post.excerpt,
  abstract: post.answer,
  datePublished: post.date,
  dateModified: post.updated,
  keywords: post.tags.join(", "),
  image: `${site.url}/opengraph-image`,
  author: org,
  publisher: org,
  mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  inLanguage: "en",
});
