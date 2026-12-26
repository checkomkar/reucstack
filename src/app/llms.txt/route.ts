import { blogPosts } from "@/lib/blog-data";
import { formatPrice, homeFaqs, plans, pricingFaqs, services, site, steps } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text summary for AI assistants. Built from the same data as the pages so the two cannot drift apart. */
export function GET() {
  const body = `# ${site.name}

> ${site.description}

Based in ${site.city}, ${site.country}. Contact: ${site.email}, ${site.phone}.

## Services
${services.map((s) => `- [${s.name}](${site.url}/services#${s.id}): ${s.answer}`).join("\n")}

## How it works
${steps.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`).join("\n")}

## Pricing (per interview, first two free)
${plans.map((p) => `- ${p.name}: ${formatPrice(p, "USD")} or ${formatPrice(p, "INR")}. ${p.points.join(", ")}.`).join("\n")}

## Questions and answers
${[...homeFaqs, ...pricingFaqs].map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Guides
${blogPosts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
