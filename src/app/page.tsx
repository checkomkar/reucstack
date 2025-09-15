"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Target, ArrowRight, Star, MessageSquare } from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";
import Head from "next/head";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroSubtitleRef = useRef<HTMLHeadingElement>(null);
  const heroDescriptionRef = useRef<HTMLParagraphElement>(null);
  const heroButtonsRef = useRef<HTMLDivElement>(null);
  const heroTrustRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const servicesHeaderRef = useRef<HTMLDivElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const processHeaderRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    const tl = gsap.timeline();
    
    // Hero section trending text animation
    // Set initial states
    gsap.set([heroDescriptionRef.current, heroButtonsRef.current, heroTrustRef.current], {
      opacity: 0,
      y: 100
    });

    // Split text into individual letters for animation
    const titleText = "Professional Interview";
    const subtitleText = "Services for Hiring";
    
    // Create spans for each letter
    if (heroTitleRef.current) {
      heroTitleRef.current.innerHTML = titleText.split('').map(letter => 
        `<span class="letter">${letter === ' ' ? '&nbsp;' : letter}</span>`
      ).join('');
    }
    
    if (heroSubtitleRef.current) {
      heroSubtitleRef.current.innerHTML = subtitleText.split('').map(letter => 
        `<span class="letter">${letter === ' ' ? '&nbsp;' : letter}</span>`
      ).join('');
    }

    // Set initial state for letters
    gsap.set([heroTitleRef.current, heroSubtitleRef.current], { opacity: 1 });
    gsap.set([heroTitleRef.current, heroSubtitleRef.current].flatMap(el => 
      el?.querySelectorAll('.letter') || []
    ), {
      opacity: 0,
      y: 50,
      rotationX: 90,
      transformOrigin: "center bottom"
    });

    // Animate title letters with stagger
    tl.to(heroTitleRef.current?.querySelectorAll('.letter') || [], {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.8,
      stagger: 0.05,
      ease: "back.out(1.7)"
    });

    // Animate subtitle letters with stagger and slight delay
    tl.to(heroSubtitleRef.current?.querySelectorAll('.letter') || [], {
      opacity: 1,
      y: 0,
      rotationX: 0,
      duration: 0.6,
      stagger: 0.03,
      ease: "elastic.out(1, 0.5)"
    }, "-=0.4");

    // Animate description with slide up effect
    tl.fromTo(heroDescriptionRef.current, 
      { 
        opacity: 0, 
        y: 60,
        x: -30
      },
      { 
        opacity: 1, 
        y: 0,
        x: 0,
        duration: 0.8,
        ease: "power3.out"
      },
      "-=0.4"
    );

    // Animate buttons with scale and bounce
    tl.fromTo(heroButtonsRef.current, 
      { 
        opacity: 0, 
        y: 40,
        scale: 0.8
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "back.out(1.4)"
      },
      "-=0.3"
    );

    // Animate trust indicators with stagger
    tl.fromTo(heroTrustRef.current?.children || [], 
      { 
        opacity: 0, 
        y: 30,
        scale: 0.9
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
      },
      "-=0.2"
    );

    // Services header scroll-triggered animation
    gsap.fromTo(servicesHeaderRef.current,
      { 
        opacity: 0, 
        y: 30
      },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: servicesHeaderRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Services section scroll-triggered animation
    gsap.fromTo(servicesRef.current?.children || [],
      { 
        opacity: 0, 
        y: 50,
        scale: 0.95
      },
      { 
        opacity: 1, 
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: servicesRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Process header scroll-triggered animation
    gsap.fromTo(processHeaderRef.current,
      { 
        opacity: 0, 
        y: 30
      },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: processHeaderRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Process section scroll-triggered animation
    gsap.fromTo(processRef.current?.children || [],
      { 
        opacity: 0, 
        x: -50,
        y: 30
      },
      { 
        opacity: 1, 
        x: 0,
        y: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: processRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // CTA section - no animation needed

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "ReucStack",
              "description": "Professional interview services for better hiring decisions",
              "url": "https://reucstack.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://reucstack.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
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
          aria-label="Hero section"
        >
        {/* Animated Grid Background */}
        <AnimatedGrid />
        
        {/* White overlay */}
        <div className="absolute inset-0 bg-white/50 z-5 pointer-events-none"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 ref={heroTitleRef} className="trending-text hero-title text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Professional Interview
          </h1>
          <h2 ref={heroSubtitleRef} className="hero-subtitle text-5xl md:text-6xl font-bold block mb-6">
            Services for Hiring
          </h2>
          <p ref={heroDescriptionRef} className="hero-description text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Expert skill-based interviews that help you make better hiring decisions. 
            We handle the technical assessments, soft skills evaluation, and role-based interviews 
            so you can focus on building your team.
          </p>
          <div ref={heroButtonsRef} className="hero-buttons flex flex-col gap-4 justify-center items-center">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-6 rounded-lg text-center max-w-md">
              <h3 className="text-xl font-bold mb-2">Try our service</h3>
              <p className="text-lg mb-4">Get your first 2 interviews FREE!</p>
              <p className="text-sm opacity-90 mb-4">Test our service risk-free</p>
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 text-lg font-semibold"
                onClick={() => {
                  window.location.href = '/contact';
                }}
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                Send Message
              </Button>
            </div>
            <Link href="/services">
              <Button size="lg" variant="outline" className="px-8 py-4 text-lg">
                Learn More
              </Button>
            </Link>
          </div>
          
          {/* Trust indicators */}
          <div ref={heroTrustRef} className="mt-12 flex flex-wrap justify-center items-center gap-8 text-gray-500">
            <div className="hero-trust-item flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span>500+ Companies Trust Us</span>
            </div>
            <div className="hero-trust-item flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>95% Success Rate</span>
            </div>
            <div className="hero-trust-item flex items-center gap-2">
              <Users className="w-5 h-5 text-slate-600" />
              <span>10,000+ Interviews Conducted</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50" aria-label="Our Interview Services">
        <div className="container mx-auto px-4">
          <header ref={servicesHeaderRef} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Interview Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive interview solutions tailored to your specific hiring needs
            </p>
          </header>
          
          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
              <CardHeader>
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
                  <Target className="w-6 h-6 text-slate-800" />
                </div>
                <CardTitle className="text-xl">Technical Interviews</CardTitle>
                <CardDescription>
                  In-depth technical assessments covering programming, system design, and problem-solving skills.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Coding challenges and algorithms</li>
                  <li>• System design discussions</li>
                  <li>• Technology-specific expertise</li>
                  <li>• Real-world problem scenarios</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-xl">Soft Skills Assessment</CardTitle>
                <CardDescription>
                  Evaluate communication, leadership, teamwork, and cultural fit through structured interviews.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Communication skills evaluation</li>
                  <li>• Leadership and teamwork assessment</li>
                  <li>• Cultural fit analysis</li>
                  <li>• Behavioral interview techniques</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 shadow-md">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
                  <CheckCircle className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-xl">Role-based Evaluations</CardTitle>
                <CardDescription>
                  Customized assessments designed specifically for your role requirements and company needs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Custom role-specific questions</li>
                  <li>• Industry-relevant scenarios</li>
                  <li>• Competency-based evaluation</li>
                  <li>• Detailed candidate reports</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white" aria-label="How It Works">
        <div className="container mx-auto px-4">
          <header ref={processHeaderRef} className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, efficient process that saves you time and delivers quality results
            </p>
          </header>
          
          <div ref={processRef} className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Share Job Description</h3>
              <p className="text-gray-600">Send us your job requirements and we&apos;ll create a customized interview plan.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">We Interview</h3>
              <p className="text-gray-600">Our expert interviewers conduct thorough assessments with your candidates.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Detailed Feedback</h3>
              <p className="text-gray-600">Receive comprehensive reports with recommendations and insights.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                4
              </div>
              <h3 className="text-xl font-semibold mb-2">Make the Hire</h3>
              <p className="text-gray-600">Use our insights to make confident hiring decisions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-20 bg-slate-800 text-white" aria-label="Call to Action">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Improve Your Hiring Process?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of companies that trust us with their most important hiring decisions. 
            Get started with a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg">
                Book a Free Demo
                <ArrowRight className="ml-2 w-5 h-5" />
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