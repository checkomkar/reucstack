import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cta from "@/components/Cta";
import JsonLd from "@/components/JsonLd";
import { blogPosts, formatDate, getBlogPostBySlug } from "@/lib/blog-data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => blogPosts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    article: { published: post.date, modified: post.updated },
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const index = blogPosts.indexOf(post);
  const related = [1, 2, 3].map((n) => blogPosts[(index + n) % blogPosts.length]);

  return (
    <>
      <JsonLd data={articleSchema(post)} />
      <JsonLd data={breadcrumbSchema([["Guides", "/blog"], [post.title, `/blog/${post.slug}`]])} />
      <article>
        <header className="post-head">
          <div className="wrap post-col">
            <Link href="/blog" className="link">All guides</Link>
            <h1 className="display">{post.title}</h1>
            <p>
              Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </p>
          </div>
        </header>
        <div className="wrap post-col prose">
          <div className="post-answer">
            <h2>The short answer</h2>
            <p>{post.answer}</p>
          </div>
          {post.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body.map((p) => <p key={p}>{p}</p>)}
              {s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}
            </section>
          ))}
        </div>
      </article>
      <section className="section section-white" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title" className="h3">Keep reading</h2>
          <ul className="posts posts-small">
            {related.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`}>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.excerpt}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Cta />
    </>
  );
}
