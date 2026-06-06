// TechgroveX Services Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Brain, Cloud, Smartphone, Globe, TrendingUp, Shield, Code, Zap, Settings } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES } from "@/lib/data";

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

const categories = ["All", "Development", "Cloud", "AI/ML", "Marketing", "Enterprise", "Consulting", "Startups", "Security", "Quality", "Infrastructure", "Automation", "Design"];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? SERVICES : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/15 tgx-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 tgx-orb" style={{ animationDelay: "2s" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Code className="w-4 h-4" />
            Our Services
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            End-to-End Technology <span className="tgx-gradient-text">Solutions</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto leading-relaxed">
            From AI-powered applications to cloud infrastructure — {SERVICES.length} specialized services designed to accelerate your business growth.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-gray-50 dark:bg-[#0A0F1E] border-b border-gray-100 dark:border-white/10 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium font-['DM_Sans'] transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                    : "bg-white dark:bg-[#0D1B3E] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, i) => {
              const Icon = getServiceIcon(service.slug);
              return (
                <RevealSection key={service.slug} delay={i * 50}>
                  <Link href={`/services/${service.slug}`}>
                    <div className="group bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover cursor-pointer h-full flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                          style={{ backgroundColor: `${service.color}15` }}
                        >
                          <Icon className="w-6 h-6" style={{ color: service.color }} />
                        </div>
                        <span className="text-xs px-2.5 py-1 rounded-full font-['DM_Sans'] font-medium" style={{ backgroundColor: `${service.color}15`, color: service.color }}>
                          {service.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed flex-1 mb-4">
                        {service.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.techStack.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 font-['DM_Sans']">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-semibold font-['DM_Sans'] group-hover:gap-2 transition-all">
                        Learn more <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Link>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 tgx-section-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-white mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8 text-lg">
            Book a free consultation with our experts and we'll help you identify the perfect solution for your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
          >
            Book Free Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
