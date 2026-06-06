// TechgroveX Portfolio Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `opacity 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}ms, transform 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}ms` }}>
      {children}
    </div>
  );
}

const projects = [
  { title: "HealthBridge Patient Portal", client: "HealthBridge Inc.", industry: "Healthcare", tech: ["React", "Node.js", "AWS", "PostgreSQL"], desc: "HIPAA-compliant patient management platform serving 50,000+ patients with telemedicine, appointment scheduling, and EHR integration.", result: "40% reduction in operational costs", color: "#DC2626", emoji: "🏥" },
  { title: "FinFlow Trading Platform", client: "FinFlow Technologies", industry: "Finance", tech: ["React", "Python", "AWS", "Redis"], desc: "Real-time algorithmic trading platform processing 10,000+ transactions per second with AI-powered market analysis.", result: "35% improvement in trading accuracy", color: "#059669", emoji: "💰" },
  { title: "RetailMax E-Commerce", client: "RetailMax", industry: "Retail", tech: ["Next.js", "Node.js", "Shopify", "Stripe"], desc: "High-performance e-commerce platform with AI product recommendations, serving 500,000+ monthly active users.", result: "60% increase in conversion rate", color: "#F59E0B", emoji: "🛍️" },
  { title: "EduLearn LMS Platform", client: "EduLearn", industry: "Education", tech: ["React", "Node.js", "Firebase", "AWS"], desc: "Comprehensive learning management system with AI tutoring, live classes, and adaptive assessments for 100,000+ students.", result: "3x higher student engagement", color: "#7C3AED", emoji: "🎓" },
  { title: "LogiCorp Supply Chain", client: "LogiCorp", industry: "Logistics", tech: ["React", "Python", "Azure", "IoT"], desc: "End-to-end supply chain automation platform with real-time tracking, predictive analytics, and warehouse management.", result: "$2M annual cost savings", color: "#1E40AF", emoji: "🚚" },
  { title: "Gulf ERP System", client: "Gulf Manufacturing Group", industry: "Manufacturing", tech: ["Angular", ".NET", "SQL Server", "Azure"], desc: "Enterprise-grade ERP system managing 10,000+ daily transactions across 5 manufacturing facilities.", result: "99.99% system uptime", color: "#0891B2", emoji: "🏭" },
  { title: "PropVision Real Estate", client: "PropVision", industry: "Real Estate", tech: ["React", "Node.js", "MongoDB", "AWS"], desc: "AI-powered real estate platform with virtual tours, market analytics, and automated property valuations.", result: "200% increase in lead generation", color: "#B45309", emoji: "🏢" },
  { title: "GovConnect Citizen Portal", client: "City Government", industry: "Government", tech: ["React", "Java", "PostgreSQL", "Azure"], desc: "Secure digital government services portal enabling 500+ government services online for 1M+ citizens.", result: "80% reduction in processing time", color: "#374151", emoji: "🏛️" },
  { title: "StartupAI MVP Platform", client: "StartupAI", industry: "Technology", tech: ["React", "Python", "OpenAI", "AWS"], desc: "AI-powered SaaS platform built from MVP to 10,000 paying customers in 6 months.", result: "$5M ARR in first year", color: "#8B5CF6", emoji: "🚀" },
];

const filters = ["All", "Healthcare", "Finance", "Retail", "Education", "Logistics", "Manufacturing", "Technology"];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filtered = activeFilter === "All" ? projects : projects.filter(p => p.industry === activeFilter);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/15 tgx-orb" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            Our <span className="tgx-gradient-text">Portfolio</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            500+ successful projects. Real results. Measurable impact. Here are some of our featured case studies.
          </p>
        </div>
      </section>

      <section className="py-8 bg-gray-50 dark:bg-[#0A0F1E] border-b border-gray-100 dark:border-white/10 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {filters.map((f) => (
              <button key={f} onClick={() => setActiveFilter(f)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium font-['DM_Sans'] transition-all duration-200 ${activeFilter === f ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "bg-white dark:bg-[#0D1B3E] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-400"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <RevealSection key={project.title} delay={i * 60}>
                <div className="group bg-white dark:bg-[#0D1B3E] rounded-2xl border border-gray-100 dark:border-white/10 tgx-card-hover overflow-hidden h-full flex flex-col">
                  <div className="h-48 flex items-center justify-center text-6xl" style={{ background: `linear-gradient(135deg, ${project.color}15, ${project.color}30)` }}>
                    {project.emoji}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-['DM_Sans'] font-medium" style={{ backgroundColor: `${project.color}15`, color: project.color }}>
                        {project.industry}
                      </span>
                      <span className="text-xs text-gray-400 font-['DM_Sans']">{project.client}</span>
                    </div>
                    <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed flex-1 mb-4">
                      {project.desc}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 font-['DM_Sans']">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold font-['DM_Sans']" style={{ backgroundColor: `${project.color}10`, color: project.color }}>
                      📈 {project.result}
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 tgx-section-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-white mb-4">Ready to Be Our Next Success Story?</h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8">Let's discuss your project and create something extraordinary together.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200">
            Start Your Project <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
