// TechgroveX Technologies Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Code } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TECHNOLOGIES } from "@/lib/data";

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

const techSections = [
  { key: "frontend", label: "Frontend Technologies", color: "#1E40AF", desc: "Building stunning, performant user interfaces with modern frameworks." },
  { key: "backend", label: "Backend Technologies", color: "#059669", desc: "Scalable server-side solutions powering complex business logic." },
  { key: "mobile", label: "Mobile Technologies", color: "#7C3AED", desc: "Native and cross-platform mobile apps for iOS and Android." },
  { key: "cloud", label: "Cloud Technologies", color: "#0891B2", desc: "Enterprise cloud infrastructure across all major providers." },
  { key: "ai", label: "AI & Machine Learning", color: "#8B5CF6", desc: "Cutting-edge AI tools and frameworks for intelligent applications." },
  { key: "databases", label: "Databases", color: "#F59E0B", desc: "Relational and NoSQL databases for every data requirement." },
  { key: "devops", label: "DevOps & CI/CD", color: "#DC2626", desc: "Automation tools for faster, more reliable software delivery." },
  { key: "security", label: "Cyber Security", color: "#B91C1C", desc: "Security frameworks and tools to protect your digital assets." },
];

export default function Technologies() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/15 tgx-orb" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Code className="w-4 h-4" />
            Technology Stack
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            100+ <span className="tgx-gradient-text">Technologies</span> Mastered
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            We leverage the world's most powerful technologies to build solutions that scale, perform, and endure.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {techSections.map((section, si) => (
              <RevealSection key={section.key} delay={si * 50}>
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 rounded-full" style={{ backgroundColor: section.color }} />
                    <div>
                      <h2 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white">{section.label}</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400 font-['DM_Sans']">{section.desc}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {(TECHNOLOGIES[section.key as keyof typeof TECHNOLOGIES] as string[]).map((tech, ti) => (
                      <div
                        key={tech}
                        className="px-5 py-3 rounded-xl font-semibold font-['Space_Grotesk'] text-sm border-2 transition-all hover:-translate-y-1 duration-200 cursor-default"
                        style={{ borderColor: `${section.color}40`, color: section.color, backgroundColor: `${section.color}08` }}
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 tgx-section-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-white mb-4">
            Need a Specific Technology?
          </h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8">
            We're always expanding our technology expertise. If you need a specific technology, let's talk.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200">
            Discuss Your Requirements <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
