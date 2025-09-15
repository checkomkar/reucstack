import { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/lib/blog-data";
import AnimatedGrid from "@/components/AnimatedGrid";

export const metadata: Metadata = {
  title: "Blog - ReucStack | Interview Tips & Hiring Insights",
  description: "Expert insights on hiring, interviews, and talent acquisition. Learn best practices for technical interviews, soft skills assessment, and building great teams.",
  keywords: "hiring blog, interview tips, talent acquisition, recruitment insights, technical interviews, soft skills",
  openGraph: {
    title: "Blog - ReucStack | Interview Tips & Hiring Insights",
    description: "Expert insights on hiring, interviews, and talent acquisition. Learn best practices for technical interviews, soft skills assessment, and building great teams.",
    type: "website",
    url: "https://reucstack.com/blog",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog - ReucStack | Interview Tips & Hiring Insights",
    description: "Expert insights on hiring, interviews, and talent acquisition. Learn best practices for technical interviews, soft skills assessment, and building great teams.",
  },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-white">
        {/* Animated Grid Background */}
        <AnimatedGrid />
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Interview Tips & Hiring Insights
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Expert advice on hiring, interviews, and talent acquisition. Learn from our experience 
              conducting thousands of interviews for companies worldwide.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input 
                placeholder="Search articles..." 
                className="pl-10 pr-4 py-3 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Article</h2>
          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <div className="h-64 md:h-full bg-gradient-to-br from-slate-800 to-slate-600 flex items-center justify-center">
                    <div className="text-center text-white p-8">
                      <h3 className="text-2xl font-bold mb-4">The Complete Guide to Technical Interviews</h3>
                      <p className="text-slate-200">Master the art of technical assessment</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2">
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        Dec 15, 2024
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        8 min read
                      </span>
                    </div>
                    <CardTitle className="text-2xl">The Complete Guide to Technical Interviews</CardTitle>
                    <CardDescription className="text-base">
                      Learn how to design effective technical interviews that accurately assess candidate skills 
                      while providing a positive experience. This comprehensive guide covers everything from 
                      question design to evaluation criteria.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-slate-100 text-slate-800 text-sm rounded-full">Technical Interviews</span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Hiring</span>
                      <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full">Best Practices</span>
                    </div>
                    <Link href="/blog/complete-guide-technical-interviews">
                      <Button className="w-full md:w-auto">
                        Read Article
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-2">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </span>
                  </div>
                  <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`}>
                    <Button variant="outline" className="w-full">
                      Read More
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get the latest hiring insights and interview tips delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <Input 
              placeholder="Enter your email" 
              className="flex-1 text-gray-900"
            />
            <Button className="bg-white text-slate-800 hover:bg-gray-100 font-semibold">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
