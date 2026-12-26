import Link from "next/link";
import Cta from "@/components/Cta";
import PageHero from "@/components/PageHero";
import { blogPosts } from "@/lib/blog-data";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Interview guides for hiring teams",
  description: "Practical guides to technical interviews, soft skills, culture fit, remote interviewing, question design and inclusive hiring.",
  path: "/blog",
});

export default function Blog() {
  return (
    <>
      <PageHero title="Guides to better interviews" crumbs={[["Guides", "/blog"]]}>
        <p>Short, practical reading for anyone who interviews. Each guide opens with the answer.</p>
      </PageHero>
      <section className="section" aria-label="All guides">
        <ul className="wrap posts">
          {blogPosts.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}>
                <h2 className="h2">{p.title}</h2>
                <p>{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Cta />
    </>
  );
}
