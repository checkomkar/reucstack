"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Code, 
  Users, 
  Target, 
  CheckCircle, 
  Clock, 
  FileText, 
  MessageSquare, 
  TrendingUp,
  Shield,
  Award,
  Lightbulb,
  Zap
} from "lucide-react";
import Head from "next/head";
import AnimatedGrid from "@/components/AnimatedGrid";

export default function Services() {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    tl.fromTo(servicesRef.current?.children || [],
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out"
      },
      "-=0.5"
    );

    tl.fromTo(featuresRef.current?.children || [],
      { opacity: 0, scale: 0.9 },
      { 
        opacity: 1, 
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.2)"
      },
      "-=0.3"
    );
  }, []);

  return (
    <>
      <Head>
        <title>Interview Services - Technical & Soft Skills Assessment | ReucStack</title>
        <meta name="description" content="Professional interview services including technical interviews, soft skills assessment, and role-based evaluations. Expert interviewers help you hire the best talent." />
        <meta name="keywords" content="interview services, technical interviews, soft skills assessment, hiring solutions, talent evaluation, recruitment services" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Professional Interview Services",
              "description": "Comprehensive interview solutions including technical assessments, soft skills evaluation, and role-based interviews",
              "provider": {
                "@type": "Organization",
                "name": "ReucStack"
              },
              "serviceType": "Interview Services",
              "areaServed": "Worldwide",
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Interview Services",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Technical Interviews"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Soft Skills Assessment"
                    }
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Role-based Evaluations"
                    }
                  }
                ]
              }
            })
          }}
        />
      </Head>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section 
          ref={heroRef} 
          className="relative py-20 bg-cover bg-center bg-no-repeat"
        //   style={{
        //     backgroundImage: "url('/images/TalBg.jpg')"
        //   }}
          aria-label="Services Hero Section"
        >
        {/* Animated Grid Background */}
        <AnimatedGrid />
        
        {/* White overlay */}
        <div className="absolute inset-0 bg-white/85" aria-hidden="true"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Interview
            <span className="text-slate-800 block">Services</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Comprehensive interview solutions designed to help you identify the best talent. 
            From technical assessments to cultural fit evaluations, we cover every aspect of the hiring process.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 text-lg">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20" aria-label="Detailed Services">
        <div className="container mx-auto px-4">
          <div ref={servicesRef} className="space-y-16">
            
            {/* Technical Interviews */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-slate-100 rounded-lg flex items-center justify-center mr-4" aria-hidden="true">
                    <Code className="w-8 h-8 text-slate-800" />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900">Technical Interviews</h2>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Our expert technical interviewers assess candidates&apos; programming skills, problem-solving abilities, 
                  and technical knowledge through comprehensive coding challenges and system design discussions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Coding Challenges</h4>
                      <p className="text-sm text-gray-600">Algorithm and data structure problems</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">System Design</h4>
                      <p className="text-sm text-gray-600">Architecture and scalability discussions</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Code Review</h4>
                      <p className="text-sm text-gray-600">Best practices and code quality assessment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Technology Expertise</h4>
                      <p className="text-sm text-gray-600">Framework and language-specific knowledge</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="shadow-lg border-0">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">What We Cover</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span>Frontend: React, Vue, Angular, JavaScript/TypeScript</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span>Backend: Node.js, Python, Java, .NET, Go</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span>Mobile: React Native, Flutter, iOS, Android</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span>DevOps: AWS, Docker, Kubernetes, CI/CD</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <span>Data: SQL, NoSQL, Machine Learning, Analytics</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Soft Skills Assessment */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <Card className="shadow-lg border-0 lg:order-1">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">Assessment Areas</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <MessageSquare className="w-5 h-5 text-slate-600" />
                      <span>Communication and presentation skills</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-slate-600" />
                      <span>Leadership and team collaboration</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Lightbulb className="w-5 h-5 text-slate-600" />
                      <span>Problem-solving and critical thinking</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <TrendingUp className="w-5 h-5 text-slate-600" />
                      <span>Adaptability and learning agility</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Shield className="w-5 h-5 text-slate-600" />
                      <span>Cultural fit and values alignment</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              <div className="lg:order-2">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mr-4" aria-hidden="true">
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900">Soft Skills Assessment</h2>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Evaluate candidates&apos; interpersonal skills, communication abilities, and cultural fit through 
                  structured behavioral interviews and situational assessments.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Behavioral Interviews</h4>
                      <p className="text-sm text-gray-600">STAR method evaluation</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Situational Judgment</h4>
                      <p className="text-sm text-gray-600">Real-world scenario responses</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Communication Style</h4>
                      <p className="text-sm text-gray-600">Clarity and effectiveness assessment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Cultural Alignment</h4>
                      <p className="text-sm text-gray-600">Values and work style fit</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Role-based Evaluations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mr-4" aria-hidden="true">
                    <Target className="w-8 h-8 text-purple-600" />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-900">Role-based Evaluations</h2>
                </div>
                <p className="text-lg text-gray-600 mb-6">
                  Customized assessments tailored to specific roles and industries. We design interview 
                  processes that match your exact requirements and company culture.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Custom Questions</h4>
                      <p className="text-sm text-gray-600">Role-specific interview design</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Industry Focus</h4>
                      <p className="text-sm text-gray-600">Sector-specific expertise</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Competency Mapping</h4>
                      <p className="text-sm text-gray-600">Skills framework alignment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                    <div>
                      <h4 className="font-semibold">Detailed Reports</h4>
                      <p className="text-sm text-gray-600">Comprehensive candidate analysis</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="shadow-lg border-0">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">Popular Role Types</h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Software Engineers & Developers</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Product Managers & Designers</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Data Scientists & Analysts</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Sales & Marketing Professionals</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <Award className="w-5 h-5 text-purple-500" />
                      <span>Leadership & Executive Roles</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine expertise, technology, and proven methodologies to deliver exceptional interview experiences
            </p>
          </div>
          
          <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Clock className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                <CardTitle>Fast Turnaround</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Complete interview reports delivered within 24 hours of completion.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <FileText className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Detailed Reports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Comprehensive analysis with scores, recommendations, and next steps.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Shield className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Confidential & Secure</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">All interviews and data handled with strict confidentiality protocols.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <CardTitle>Proven Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">95% client satisfaction rate with measurable hiring improvements.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Hiring Process?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let our expert interviewers help you identify the best talent for your team. 
            Start with a free consultation to discuss your specific needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Schedule Consultation
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" className="border-2 border-white text-white hover:bg-white hover:text-slate-800 px-8 py-4 text-lg font-semibold bg-transparent">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
