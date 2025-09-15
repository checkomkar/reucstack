"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Target, 
  Users, 
  Award, 
  CheckCircle, 
  Linkedin,
  Mail,
  TrendingUp,
  Shield,
  Clock,
  Zap,
  Heart
} from "lucide-react";
import Head from "next/head";
import Image from "next/image";
import AnimatedGrid from "@/components/AnimatedGrid";

export default function About() {
  const heroRef = useRef<HTMLDivElement>(null);
  const missionRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    tl.fromTo(missionRef.current, 
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

    tl.fromTo(whyUsRef.current?.children || [],
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out"
      },
      "-=0.3"
    );

    tl.fromTo(statsRef.current?.children || [],
      { opacity: 0, scale: 0.8 },
      { 
        opacity: 1, 
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.2)"
      },
      "-=0.4"
    );

    tl.fromTo(teamRef.current?.children || [],
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=0.2"
    );
  }, []);

  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      bio: "Former VP of Engineering at TechCorp with 15+ years of hiring experience. Expert in technical interviews and team building.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      linkedin: "#"
    },
    {
      name: "Michael Rodriguez",
      role: "Head of Technical Interviews",
      bio: "Senior Software Architect with expertise in system design and full-stack development. Conducted 1000+ technical interviews.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      linkedin: "#"
    },
    {
      name: "Emily Johnson",
      role: "Behavioral Interview Specialist",
      bio: "Industrial Psychologist specializing in talent assessment and organizational behavior. PhD from Stanford University.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      linkedin: "#"
    },
    {
      name: "David Park",
      role: "Client Success Manager",
      bio: "Former HR Director with deep understanding of hiring challenges across different industries and company sizes.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      linkedin: "#"
    }
  ];

  return (
    <>
      <Head>
        <title>About ReucStack - Professional Interview Services Team</title>
        <meta name="description" content="Learn about ReucStack's mission to revolutionize hiring through expert interview services. Meet our team of experienced interviewers and discover our commitment to fair, unbiased talent assessment." />
        <meta name="keywords" content="about reucstack, interview services team, hiring experts, talent assessment company, professional interviewers" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "AboutPage",
              "name": "About ReucStack",
              "description": "Learn about ReucStack's mission to revolutionize hiring through expert interview services",
              "mainEntity": {
                "@type": "Organization",
                "name": "ReucStack",
                "foundingDate": "2019",
                "description": "Professional interview services for better hiring decisions",
                "employee": [
                  {
                    "@type": "Person",
                    "name": "Sarah Chen",
                    "jobTitle": "CEO & Founder"
                  },
                  {
                    "@type": "Person",
                    "name": "Michael Rodriguez",
                    "jobTitle": "Head of Technical Interviews"
                  },
                  {
                    "@type": "Person",
                    "name": "Emily Johnson",
                    "jobTitle": "Behavioral Interview Specialist"
                  },
                  {
                    "@type": "Person",
                    "name": "David Park",
                    "jobTitle": "Client Success Manager"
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
          aria-label="About Hero Section"
        >
        {/* Animated Grid Background */}
        <AnimatedGrid />
        
        {/* White overlay */}
        <div className="absolute inset-0 bg-white/85" aria-hidden="true"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            About
            <span className="text-slate-800 block">ReucStack</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            We&apos;re on a mission to revolutionize hiring by providing expert interview services 
            that help companies make better talent decisions and candidates showcase their true potential.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div ref={missionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 mb-6">
                To bridge the gap between exceptional talent and great opportunities by providing 
                professional, unbiased, and comprehensive interview services that benefit both 
                employers and candidates.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                We believe that the right interview process can unlock potential, reduce bias, 
                and create better matches between companies and candidates, leading to more 
                successful hires and fulfilling careers.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-800">2019</div>
                  <div className="text-sm text-gray-500">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-800">500+</div>
                  <div className="text-sm text-gray-500">Companies Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-slate-800">10K+</div>
                  <div className="text-sm text-gray-500">Interviews Conducted</div>
                </div>
              </div>
            </div>
            <Card className="shadow-lg border-0 bg-gradient-to-br from-slate-50 to-white">
              <CardContent className="p-8">
                <Target className="w-12 h-12 text-slate-800 mb-6" />
                <h3 className="text-2xl font-semibold mb-4">Our Vision</h3>
                <p className="text-gray-600 mb-6">
                  To become the global standard for professional interview services, 
                  making quality talent assessment accessible to companies of all sizes 
                  while ensuring fair and respectful treatment of all candidates.
                </p>
                <div className="flex items-center space-x-2 text-slate-800">
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Driven by fairness and excellence</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose ReucStack?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We combine deep expertise, proven methodologies, and cutting-edge technology 
              to deliver exceptional interview experiences.
            </p>
          </div>
          
          <div ref={whyUsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Award className="w-12 h-12 text-slate-800 mb-4" />
                <CardTitle>Expert Interviewers</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Our team consists of seasoned professionals with extensive experience 
                  in their respective fields and proven track records in talent assessment.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Industry veterans with 10+ years experience</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Continuous training and certification</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Shield className="w-12 h-12 text-green-600 mb-4" />
                <CardTitle>Unbiased Assessment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  We use structured interview processes and standardized evaluation 
                  criteria to ensure fair and consistent assessments for all candidates.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Standardized evaluation frameworks</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Diversity and inclusion focus</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Clock className="w-12 h-12 text-purple-600 mb-4" />
                <CardTitle>Fast Turnaround</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  We understand the urgency of hiring decisions. Our streamlined 
                  process delivers comprehensive reports within 24 hours.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Same-day interview scheduling</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>24-hour report delivery</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-orange-600 mb-4" />
                <CardTitle>Proven Results</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Our clients see measurable improvements in hire quality, 
                  retention rates, and overall hiring efficiency.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>95% client satisfaction rate</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>40% improvement in hire quality</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Zap className="w-12 h-12 text-yellow-600 mb-4" />
                <CardTitle>Technology-Enabled</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  We leverage modern technology to enhance the interview experience 
                  while maintaining the human touch that&apos;s essential for assessment.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Advanced scheduling platform</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Detailed analytics and insights</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Users className="w-12 h-12 text-indigo-600 mb-4" />
                <CardTitle>Personalized Approach</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Every company is unique. We customize our interview processes 
                  to match your specific requirements, culture, and values.
                </p>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Custom interview frameworks</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span>Dedicated client success manager</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              Numbers that showcase our commitment to excellence and client success
            </p>
          </div>
          
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-lg opacity-80">Companies Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">10K+</div>
              <div className="text-lg opacity-80">Interviews Conducted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-lg opacity-80">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">24h</div>
              <div className="text-lg opacity-80">Report Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The experts behind ReucStack, dedicated to helping you make the best hiring decisions
            </p>
          </div>
          
          <div ref={teamRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardHeader className="text-center">
                  <div className="w-24 h-24 rounded-full mx-auto mb-4 overflow-hidden">
                    <Image 
                      src={member.image} 
                      alt={member.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-slate-800 font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                  <div className="flex justify-center space-x-3">
                    <a href={member.linkedin} className="text-slate-800 hover:text-slate-900 transition-colors">
                      <Linkedin size={20} />
                    </a>
                    <a href={`mailto:${member.name.toLowerCase().replace(' ', '.')}@reucstack.com`} className="text-gray-600 hover:text-gray-800 transition-colors">
                      <Mail size={20} />
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Work With Us?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of companies that trust ReucStack with their most important hiring decisions. 
            Let&apos;s discuss how we can help you build your dream team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Schedule a Consultation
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
