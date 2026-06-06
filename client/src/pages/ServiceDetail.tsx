// TechgroveX Service Detail Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle, Brain, Cloud, Smartphone, Globe, TrendingUp, Shield, Code, Zap, Settings, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES, PROCESS_STEPS, TESTIMONIALS } from "@/lib/data";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, visible };
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}ms, transform 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function getServiceIcon(slug: string) {
  if (slug.includes("ai") || slug.includes("machine-learning")) return Brain;
  if (slug.includes("cloud") || slug.includes("aws") || slug.includes("azure") || slug.includes("google-cloud")) return Cloud;
  if (slug.includes("mobile")) return Smartphone;
  if (slug.includes("marketing") || slug.includes("seo")) return TrendingUp;
  if (slug.includes("security")) return Shield;
  if (slug.includes("web")) return Globe;
  if (slug.includes("automation") || slug.includes("devops")) return Zap;
  if (slug.includes("consulting") || slug.includes("erp") || slug.includes("crm")) return Settings;
  return Code;
}

function getFAQs(serviceTitle: string) {
  return [
    { q: `What does your ${serviceTitle} service include?`, a: `Our ${serviceTitle} service includes a comprehensive end-to-end solution covering discovery, strategy, design, development, testing, deployment, and ongoing support. We tailor every engagement to your specific business requirements.` },
    { q: "How long does a typical project take?", a: "Project timelines vary based on complexity and scope. Simple projects can be completed in 4-8 weeks, while complex enterprise solutions may take 3-6 months. We provide detailed timelines during our discovery phase." },
    { q: "What is your development methodology?", a: "We follow an Agile development methodology with 2-week sprints, regular demos, and continuous feedback loops. This ensures transparency, flexibility, and alignment with your evolving business needs." },
    { q: "How do you ensure quality?", a: "Quality is embedded in every step of our process. We use automated testing, code reviews, performance monitoring, and dedicated QA engineers to ensure every deliverable meets the highest standards." },
    { q: "Do you provide post-launch support?", a: "Yes, we offer comprehensive post-launch support packages including bug fixes, performance monitoring, security updates, and feature enhancements. Our team is available 24/7 for critical issues." },
    { q: "How do you handle project communication?", a: "We assign a dedicated project manager to every engagement. You'll have access to real-time project tracking, weekly status reports, and direct communication channels with the development team." },
    { q: "What technologies do you use?", a: "We use the latest, battle-tested technologies appropriate for each project. Our technology selection is driven by your requirements, scalability needs, and long-term maintainability." },
    { q: "Can you work with our existing systems?", a: "Absolutely. We specialize in integration with existing systems, legacy modernization, and API development. We assess your current infrastructure and design solutions that complement and enhance it." },
    { q: "How do you handle data security?", a: "Security is paramount in all our solutions. We implement industry best practices including encryption, secure authentication, regular security audits, and compliance with relevant standards (GDPR, HIPAA, SOC 2)." },
    { q: "What is your pricing model?", a: "We offer flexible pricing models including fixed-price projects, time-and-materials, and dedicated team arrangements. We provide detailed quotes after understanding your requirements during our free consultation." },
    { q: "Do you sign NDAs?", a: "Yes, we routinely sign Non-Disclosure Agreements before project discussions. Protecting your intellectual property and business confidentiality is a fundamental part of our client relationships." },
    { q: "Can you scale the team if needed?", a: "Yes, we have a large pool of specialized talent and can scale teams up or down based on project demands. We can add specialists in specific technologies or domains as your project evolves." },
    { q: "What industries do you have experience in?", a: "We have deep expertise across 15+ industries including healthcare, finance, retail, manufacturing, logistics, education, real estate, government, and technology startups." },
    { q: "Do you provide source code ownership?", a: "Yes, upon project completion and final payment, you receive full ownership of all source code, documentation, and intellectual property created for your project." },
    { q: "How do you handle project changes?", a: "We use a formal change management process. Any scope changes are documented, assessed for impact on timeline and budget, and approved by both parties before implementation." },
    { q: "What is your team's experience level?", a: "Our team consists of senior engineers with 5-15+ years of experience. All team members undergo rigorous technical assessments and continuous training to stay current with the latest technologies." },
    { q: "Do you offer training for our team?", a: "Yes, we provide comprehensive training and documentation for all solutions we deliver. We can conduct in-person or virtual training sessions to ensure your team can effectively use and maintain the solution." },
    { q: "How do you ensure on-time delivery?", a: "We use proven project management methodologies, detailed milestone planning, regular progress tracking, and proactive risk management to consistently deliver projects on time." },
    { q: "Can you help with technology strategy?", a: "Yes, our technology consulting services help you make informed decisions about technology investments, architecture choices, and digital strategy to maximize ROI and competitive advantage." },
    { q: "How do I get started?", a: "Simply book a free consultation through our website or contact us directly. We'll schedule a discovery call to understand your requirements and provide a detailed proposal within 48 hours." },
  ];
}

export default function ServiceDetail() {
  const params = useParams<{ slug: string }>();
  const service = SERVICES.find(s => s.slug === params.slug);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  if (!service) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#050B1F] flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">Service Not Found</h1>
          <Link href="/services" className="text-blue-600 hover:underline font-['DM_Sans']">View All Services</Link>
        </div>
      </div>
    );
  }

  const Icon = getServiceIcon(service.slug);
  const faqs = getFAQs(service.title);
  const relatedServices = SERVICES.filter(s => s.slug !== service.slug && s.category === service.category).slice(0, 3);
  const testimonials = TESTIMONIALS.slice(0, 3);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full tgx-orb" style={{ backgroundColor: `${service.color}20` }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 tgx-orb" style={{ animationDelay: "2s" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-['DM_Sans'] text-gray-400 mb-6">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-blue-400 transition-colors">Services</Link>
            <span>/</span>
            <span className="text-blue-400">{service.title}</span>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-['DM_Sans'] mb-6 border"
                style={{ backgroundColor: `${service.color}20`, borderColor: `${service.color}40`, color: service.color }}
              >
                <Icon className="w-4 h-4" />
                {service.category}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold font-['Sora'] text-white mb-6 leading-tight">
                {service.title}
              </h1>
              <p className="text-xl text-gray-300 font-['DM_Sans'] leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
                >
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold font-['Sora'] hover:bg-white/10 transition-all duration-200"
                >
                  View Case Studies
                </Link>
              </div>
            </div>
            <div className="hidden lg:flex justify-center">
              <div
                className="w-64 h-64 rounded-3xl flex items-center justify-center shadow-2xl"
                style={{ backgroundColor: `${service.color}20`, border: `2px solid ${service.color}40` }}
              >
                <Icon className="w-32 h-32" style={{ color: service.color }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Business <span className="tgx-gradient-text">Benefits</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] max-w-2xl mx-auto">
                Measurable outcomes that directly impact your bottom line.
              </p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.benefits.map((benefit, i) => (
              <RevealSection key={benefit} delay={i * 60}>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-[#0D1B3E] border border-gray-100 dark:border-white/10">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${service.color}15` }}>
                    <CheckCircle className="w-4 h-4" style={{ color: service.color }} />
                  </div>
                  <span className="text-gray-800 dark:text-gray-200 font-['DM_Sans'] font-medium">{benefit}</span>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Technology <span className="tgx-gradient-text">Stack</span>
              </h2>
            </div>
          </RevealSection>
          <div className="flex flex-wrap justify-center gap-3">
            {service.techStack.map((tech, i) => (
              <RevealSection key={tech} delay={i * 40}>
                <div
                  className="px-5 py-3 rounded-xl font-semibold font-['Space_Grotesk'] text-sm border-2 transition-all hover:-translate-y-1 duration-200"
                  style={{ borderColor: `${service.color}40`, color: service.color, backgroundColor: `${service.color}08` }}
                >
                  {tech}
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Our <span className="tgx-gradient-text">Process</span>
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.slice(0, 4).map((step, i) => (
              <RevealSection key={step.step} delay={i * 80}>
                <div className="text-center">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-xl font-['Space_Grotesk'] mx-auto mb-4 shadow-lg shadow-blue-500/30">
                    {step.step}
                  </div>
                  <h3 className="font-bold font-['Sora'] text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-['DM_Sans']">{step.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Industry <span className="tgx-gradient-text">Applications</span>
              </h2>
            </div>
          </RevealSection>
          <div className="flex flex-wrap justify-center gap-3">
            {service.industries.map((ind, i) => (
              <RevealSection key={ind} delay={i * 40}>
                <div className="px-5 py-3 rounded-xl bg-white dark:bg-[#0D1B3E] border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-300 font-['DM_Sans'] font-medium text-sm shadow-sm hover:border-blue-300 dark:hover:border-blue-700 transition-colors">
                  {ind}
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Client <span className="tgx-gradient-text">Success Stories</span>
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <RevealSection key={t.name} delay={i * 80}>
                <div className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10">
                  <p className="text-gray-700 dark:text-gray-300 font-['DM_Sans'] text-sm leading-relaxed mb-4">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm font-['Space_Grotesk']">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-sm font-semibold font-['Sora'] text-gray-900 dark:text-white">{t.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">{t.role}</div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Frequently Asked <span className="tgx-gradient-text">Questions</span>
              </h2>
            </div>
          </RevealSection>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <RevealSection key={i} delay={i * 30}>
                <div className="bg-white dark:bg-[#0D1B3E] rounded-xl border border-gray-100 dark:border-white/10 overflow-hidden">
                  <button
                    onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="font-semibold font-['Sora'] text-gray-900 dark:text-white text-sm pr-4">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${openFAQ === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFAQ === i && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 tgx-section-dark">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8">
            Tell us about your project and we'll get back to you within 24 hours with a detailed proposal.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
          >
            Get Free Quote for {service.title}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-20 bg-white dark:bg-[#050B1F]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-8">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedServices.map((s) => {
                const RelIcon = getServiceIcon(s.slug);
                return (
                  <Link key={s.slug} href={`/services/${s.slug}`}>
                    <div className="group bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover cursor-pointer">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${s.color}15` }}>
                        <RelIcon className="w-5 h-5" style={{ color: s.color }} />
                      </div>
                      <h3 className="font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-sm">{s.title}</h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">{s.shortDesc}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
