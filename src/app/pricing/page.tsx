"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, X, Star, ArrowRight, Target, Zap, MessageSquare } from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";

export default function Pricing() {
  const heroRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const [isIndia, setIsIndia] = useState<boolean>(false);

  useEffect(() => {
    // Detect user location
    const detectLocation = async () => {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data = await response.json();
        setIsIndia(data.country_code === 'IN');
      } catch (error) {
        console.error('Error detecting location:', error);
        // Default to USD if detection fails
        setIsIndia(false);
      }
    };

    detectLocation();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero section animation
    gsap.fromTo(heroRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );

    // Pricing cards animation
    gsap.fromTo(pricingRef.current?.children || [],
      { opacity: 0, y: 50, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: pricingRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // FAQ section animation
    gsap.fromTo(faqRef.current,
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: faqRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse"
        }
      }
    );


    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const pricingPlans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started",
      priceUSD: "$50",
      priceINR: "₹3,000",
      period: "per interview",
      features: [
        "1-hour technical interview",
        "Basic coding assessment",
        "Written feedback report",
        "Email support",
        "48-hour turnaround"
      ],
      limitations: [
        "No soft skills assessment",
        "Basic report format only"
      ],
      popular: false,
      icon: Target,
      color: "slate"
    },
    {
      name: "Professional",
      description: "Most popular for growing companies",
      priceUSD: "$80",
      priceINR: "₹5,000",
      period: "per interview",
      features: [
        "1.5-hour comprehensive interview",
        "Technical + soft skills assessment",
        "Detailed written report",
        "Video recording (optional)",
        "Priority support",
        "24-hour turnaround",
        "Follow-up consultation call"
      ],
      limitations: [],
      popular: true,
      icon: Star,
      color: "blue"
    },
    {
      name: "Enterprise",
      description: "For large teams with complex needs",
      priceUSD: "$120",
      priceINR: "₹7,500",
      period: "per interview",
      features: [
        "2-hour multi-round interview",
        "Full technical + soft skills + culture fit",
        "Comprehensive written report",
        "Video recording included",
        "Dedicated account manager",
        "Same-day turnaround",
        "Multiple follow-up calls",
        "Custom assessment criteria",
        "Integration with your ATS"
      ],
      limitations: [],
      popular: false,
      icon: Zap,
      color: "emerald"
    }
  ];

  const faqs = [
    {
      question: "How does the pricing work?",
      answer: "Our pricing is per interview conducted. You only pay for the interviews we actually perform, with no monthly fees or hidden costs. Each plan includes different levels of assessment depth and reporting."
    },
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. If you're on a higher plan and want to use a lower-tier service, you'll be charged the lower rate for that specific interview."
    },
    {
      question: "What's included in the turnaround time?",
      answer: "Turnaround time refers to when you'll receive the complete written report after the interview. This includes our detailed assessment, recommendations, and any additional insights we've gathered."
    },
    {
      question: "Do you offer volume discounts?",
      answer: "Yes! For companies conducting 20+ interviews per month, we offer custom pricing with significant discounts. Contact our sales team to discuss your specific needs and get a tailored quote."
    },
    {
      question: "What if I'm not satisfied with an interview?",
      answer: "We stand behind our work with a 100% satisfaction guarantee. If you're not completely satisfied with an interview or report, we'll conduct a replacement interview at no additional cost."
    },
    {
      question: "Can I integrate with my existing ATS?",
      answer: "Yes, our Enterprise plan includes ATS integration. We can work with most popular applicant tracking systems to seamlessly transfer candidate data and interview results."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section ref={heroRef} className="relative py-20 bg-gradient-to-br from-slate-50 to-gray-100">
        {/* Animated Grid Background */}
        <AnimatedGrid />
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent
            <span className="block pricing-gradient-text">
              Pricing
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Choose the perfect plan for your hiring needs. No hidden fees, no long-term contracts. 
            Pay only for the interviews you need, when you need them.
          </p>
          
          {/* Try our service offer */}
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-6 rounded-lg text-center max-w-md">
              <h3 className="text-xl font-bold mb-2">Try our service</h3>
              <p className="text-lg mb-4">Get your first 2 interviews FREE!</p>
              <p className="text-sm opacity-90 mb-4">Test our service risk-free</p>
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 text-lg font-semibold"
                onClick={() => {
                  const contactForm = document.querySelector('#contact-form');
                  if (contactForm) {
                    contactForm.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.href = '/contact';
                  }
                }}
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                Send Message
              </Button>
            </div>
          </div>
          
          <div className="flex justify-center mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-gray-200">
              <span className="text-sm text-gray-600">
                Pricing shown in {isIndia ? "Indian Rupees (₹)" : "US Dollars ($)"}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>100% satisfaction guarantee</span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div ref={pricingRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan) => {
              const IconComponent = plan.icon;
              const isPopular = plan.popular;
              
              return (
                <Card 
                  key={plan.name}
                  className={`pricing-card relative bg-white ${
                    isPopular 
                      ? 'border-2 border-slate-800 shadow-xl scale-105' 
                      : 'border border-gray-200 shadow-lg'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 shadow-lg">
                        <Star className="w-4 h-4 fill-current" />
                        Most Popular
                      </div>
                    </div>
                  )}
                  
                  <CardHeader className="text-center pb-8">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      plan.color === 'blue' ? 'bg-slate-50' :
                      plan.color === 'slate' ? 'bg-slate-50' :
                      'bg-emerald-50'
                    }`}>
                      <IconComponent className={`w-8 h-8 ${
                        plan.color === 'blue' ? 'text-slate-800' :
                        plan.color === 'slate' ? 'text-slate-600' :
                        'text-emerald-600'
                      }`} />
                    </div>
                    <CardTitle className="text-2xl font-bold text-gray-900">{plan.name}</CardTitle>
                    <CardDescription className="text-lg text-gray-600">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900">
                        {isIndia ? plan.priceINR : plan.priceUSD}
                      </span>
                      <span className="text-gray-500 ml-2">{plan.period}</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <CheckCircle className="pricing-feature-check w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                      {plan.limitations.map((limitation, limitIndex) => (
                        <li key={limitIndex} className="flex items-start gap-3">
                          <X className="pricing-feature-cross w-5 h-5 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-500 line-through">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Link href="/contact" className="block">
                      <Button 
                        className={`w-full py-3 text-lg font-semibold ${
                          isPopular
                            ? 'bg-slate-800 hover:bg-slate-900 text-white shadow-lg'
                            : 'bg-gray-800 hover:bg-gray-900 text-white'
                        }`}
                      >
                        Get Started
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Compare Plans</h2>
            <p className="text-xl text-gray-600">See exactly what&apos;s included in each plan</p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="pricing-table w-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left p-6 font-semibold text-gray-900">Features</th>
                  <th className="text-center p-6 font-semibold text-gray-700">
                    Starter
                    <div className="text-sm font-normal text-gray-500 mt-1">
                      {isIndia ? "₹3,000" : "$50"}
                    </div>
                  </th>
                  <th className="text-center p-6 font-semibold text-slate-800">
                    Professional
                    <div className="text-sm font-normal text-gray-500 mt-1">
                      {isIndia ? "₹5,000" : "$80"}
                    </div>
                  </th>
                  <th className="text-center p-6 font-semibold text-gray-700">
                    Enterprise
                    <div className="text-sm font-normal text-gray-500 mt-1">
                      {isIndia ? "₹7,500" : "$120"}
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Interview Duration", starter: "1 hour", professional: "1.5 hours", enterprise: "2 hours" },
                  { feature: "Technical Assessment", starter: "✓", professional: "✓", enterprise: "✓" },
                  { feature: "Soft Skills Assessment", starter: "✗", professional: "✓", enterprise: "✓" },
                  { feature: "Culture Fit Evaluation", starter: "✗", professional: "✗", enterprise: "✓" },
                  { feature: "Video Recording", starter: "✗", professional: "Optional", enterprise: "✓" },
                  { feature: "Turnaround Time", starter: "48 hours", professional: "24 hours", enterprise: "Same day" },
                  { feature: "Follow-up Calls", starter: "✗", professional: "1 call", enterprise: "Multiple calls" },
                  { feature: "ATS Integration", starter: "✗", professional: "✗", enterprise: "✓" },
                  { feature: "Dedicated Support", starter: "Email", professional: "Priority", enterprise: "Dedicated Manager" }
                ].map((row, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="p-6 font-medium text-gray-900">{row.feature}</td>
                    <td className="p-6 text-center text-gray-600">{row.starter}</td>
                    <td className="p-6 text-center text-slate-800 font-medium">{row.professional}</td>
                    <td className="p-6 text-center text-gray-600">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faqRef} className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about our pricing and services</p>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Choose your plan and start conducting better interviews today. 
            No setup fees, no long-term commitments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-800 hover:bg-gray-100 px-8 py-4 text-lg font-semibold">
                Book a Free Consultation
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
  );
}
