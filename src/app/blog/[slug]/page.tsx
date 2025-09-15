import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock, Share2, User } from "lucide-react";
import { getBlogPostBySlug, getRecentPosts } from "@/lib/blog-data";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    return {
      title: "Post Not Found - ReucStack Blog",
    };
  }

  return {
    title: `${post.title} - ReucStack Blog`,
    description: post.excerpt,
    keywords: post.tags.join(", "),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      url: `https://reucstack.com/blog/${post.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  
  if (!post) {
    notFound();
  }

  const recentPosts = getRecentPosts(3);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <Link href="/blog">
            <Button variant="ghost" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <article className="py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Article Meta */}
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {post.readTime}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {post.author.name}
            </span>
          </div>

          {/* Article Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Article Excerpt */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-800 text-sm rounded-full">
                {tag}
              </span>
            ))}
          </div>

          {/* Share Button */}
          <div className="flex items-center gap-4 mb-12">
            <Button variant="outline" className="gap-2">
              <Share2 className="w-4 h-4" />
              Share Article
            </Button>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                In today&apos;s competitive job market, conducting effective interviews is more important than ever. 
                This comprehensive guide will walk you through everything you need to know about creating 
                interview processes that accurately assess candidates while providing a positive experience.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Key Principles</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              When designing your interview process, there are several key principles to keep in mind:
            </p>

            <ul className="list-disc list-inside space-y-3 text-gray-700 mb-8">
              <li><strong>Consistency:</strong> Ensure all candidates go through the same process</li>
              <li><strong>Relevance:</strong> Questions should directly relate to the role</li>
              <li><strong>Fairness:</strong> Avoid bias and ensure equal opportunity</li>
              <li><strong>Transparency:</strong> Clearly communicate the process to candidates</li>
            </ul>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Best Practices</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Here are some proven best practices that can help you conduct more effective interviews:
            </p>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">1. Prepare Structured Questions</h3>
              <p className="text-gray-700 mb-4">
                Create a standardized set of questions that assess the specific skills and competencies 
                required for the role. This ensures consistency and helps you compare candidates fairly.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">2. Use Behavioral Questions</h3>
              <p className="text-gray-700 mb-4">
                Ask candidates to describe specific situations they&apos;ve faced in the past. This gives you 
                insight into how they handle real-world challenges and their problem-solving approach.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">3. Create a Comfortable Environment</h3>
              <p className="text-gray-700 mb-4">
                Make sure candidates feel comfortable and can perform at their best. This includes 
                providing clear instructions, allowing time for questions, and being respectful throughout.
              </p>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-6 mt-12">Conclusion</h2>
            <p className="text-gray-700 leading-relaxed mb-8">
              Effective interviewing is both an art and a science. By following these principles and 
              best practices, you can create interview processes that help you identify the best candidates 
              while providing a positive experience for everyone involved.
            </p>

            <div className="bg-slate-50 border-l-4 border-slate-800 p-6 rounded-r-lg">
              <p className="text-slate-800 font-medium">
                Remember: The goal of any interview is to make the best hiring decision while treating 
                candidates with respect and professionalism.
              </p>
            </div>
          </div>

          {/* Author Bio */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-gray-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{post.author.name}</h3>
                <p className="text-gray-600 mb-4">{post.author.bio}</p>
                <Button variant="outline" size="sm">
                  View Profile
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {recentPosts.map((relatedPost) => (
              <Card key={relatedPost.id} className="hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{relatedPost.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{relatedPost.readTime}</span>
                    <Link href={`/blog/${relatedPost.slug}`}>
                      <Button variant="outline" size="sm">
                        Read More
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
