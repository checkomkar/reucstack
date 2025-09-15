"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
} from "lucide-react";
import AnimatedGrid from "@/components/AnimatedGrid";

export default function Contact() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const interviewServiceHeaderRef = useRef<HTMLDivElement>(null);
  const interviewServiceCardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    const tl = gsap.timeline();
    
    tl.fromTo(heroRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    tl.fromTo(contactRef.current, 
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    );

    tl.fromTo(infoRef.current?.children || [],
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=0.3"
    );

    // Interview service header scroll-triggered animation
    gsap.fromTo(interviewServiceHeaderRef.current,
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
          trigger: interviewServiceHeaderRef.current,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Interview service cards scroll-triggered animation
    gsap.fromTo(interviewServiceCardsRef.current?.children || [],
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
          trigger: interviewServiceCardsRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section 
        ref={heroRef} 
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        // style={{
        //   backgroundImage: "url('/images/TalBg.jpg')"
        // }}
      >
        {/* Animated Grid Background */}
        <AnimatedGrid />
        
        {/* White overlay */}
        <div className="absolute inset-0 bg-white/85"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Get In
            <span className="text-slate-800 block">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Ready to transform your hiring process? Let&apos;s discuss how ReucStack 
            can help you find the perfect candidates for your team.
          </p>
          <div className="flex justify-center">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-6 rounded-lg text-center max-w-md">
              <h3 className="text-xl font-bold mb-2">Try our service</h3>
              <p className="text-lg mb-4">Get your first 2 interviews FREE!</p>
              <p className="text-sm opacity-90 mb-4">Test our service risk-free</p>
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 px-6 py-3 text-lg font-semibold"
                onClick={() => {
                  const contactForm = document.querySelector('#contact-form');
                  contactForm?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <MessageSquare className="mr-2 w-5 h-5" />
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div ref={contactRef} id="contact-form">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we&apos;ll get back to you within 24 hours. 
                Let us know about your hiring needs and we&apos;ll provide a customized solution.
              </p>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div ref={infoRef} className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
                <p className="text-gray-600 mb-8">
                  Prefer to speak directly? Reach out to us using any of the methods below. 
                  Our team is here to help you succeed.
                </p>
              </div>

              <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-slate-800" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Email Us</h3>
                      <p className="text-gray-600 mb-2">Get in touch via email for detailed inquiries</p>
                      <a href="mailto:info@reucstack.com" className="text-slate-800 hover:text-slate-900 transition-colors">
                        info@reucstack.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Call Us</h3>
                      <p className="text-gray-600 mb-2">Speak directly with our team</p>
                      <a href="tel:+919594552799" className="text-slate-800 hover:text-slate-900 transition-colors">
                        +91 9594552799
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Visit Us</h3>
                      <p className="text-gray-600 mb-2">Our headquarters in Mumbai</p>
                      <p className="text-gray-700">
                        Mumbai, India
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                      <p className="text-gray-600 mb-2">We&apos;re here when you need us</p>
                      <div className="text-gray-700 space-y-1">
                        <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                        <p>Saturday: 10:00 AM - 4:00 PM PST</p>
                        <p>Sunday: Closed</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Calendly Integration Section - Temporarily commented out */}
      {/* 
      <section ref={interviewServiceRef} className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div ref={interviewServiceHeaderRef} className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Schedule a Free Consultation</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Book a 30-minute call with our team to discuss your hiring needs and learn how we can help.
            </p>
          </div>

          <div ref={interviewServiceCardsRef} className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Users className="w-12 h-12 text-slate-800 mx-auto mb-4" />
                <CardTitle>Free Consultation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">30-minute discovery call to understand your needs</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Custom Proposal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Tailored interview solution based on your requirements</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <CardTitle>Quick Start</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Begin interviewing candidates within 48 hours</p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Book Your Free Demo</h3>
              <p className="text-gray-600 mb-8">
                Select a time that works for you and we&apos;ll send you a calendar invite with all the details.
              </p>
              
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-12 border-2 border-dashed border-slate-300">
                <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-gray-700 mb-2">Calendly Integration</h4>
                <p className="text-gray-600 mb-6">
                  This is where your Calendly booking widget would be embedded. 
                  Replace this section with your actual Calendly embed code.
                </p>
                <Button className="bg-slate-800 hover:bg-slate-900 text-white">
                  Open Calendly Booking
                </Button>
              </div>
              
              <p className="text-sm text-gray-500 mt-4">
                Can&apos;t find a suitable time? <a href="mailto:info@reucstack.com" className="text-slate-800 hover:text-slate-900">Email us</a> and we&apos;ll arrange a custom time.
              </p>
            </div>
          </div>
        </div>
      </section>
      */}

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions? We&apos;ve got answers. Here are some common questions about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">How quickly can you start interviewing?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We can typically begin interviewing candidates within 24-48 hours of receiving 
                  your job requirements and candidate information.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">What&apos;s included in your reports?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our comprehensive reports include detailed assessments, scoring rubrics, 
                  recommendations, and specific feedback on technical and soft skills.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Do you offer custom interview formats?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Yes, we customize our interview processes to match your specific requirements, 
                  company culture, and the role you&apos;re hiring for.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">What if we&apos;re not satisfied with the results?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We stand behind our work. If you&apos;re not completely satisfied with our interview 
                  service, we&apos;ll work with you to make it right or provide a full refund.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
