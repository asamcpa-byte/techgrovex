// TechgroveX Industries Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { INDUSTRIES } from "@/lib/data";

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

const industryDetails = {
  Healthcare: {
    challenges: ["HIPAA compliance", "Legacy system modernization", "Patient data security", "Interoperability"],
    solutions: ["Telemedicine platforms", "EHR/EMR systems", "AI diagnostics", "Patient portals", "Medical IoT"],
    emoji: "🏥",
  },
  Education: {
    challenges: ["Student engagement", "Remote learning", "Content delivery", "Assessment automation"],
    solutions: ["LMS platforms", "Virtual classrooms", "AI tutoring", "Student analytics", "EdTech apps"],
    emoji: "🎓",
  },
  Finance: {
    challenges: ["Regulatory compliance", "Fraud prevention", "Real-time processing", "Legacy modernization"],
    solutions: ["FinTech apps", "Trading platforms", "Risk management", "Digital banking", "Blockchain"],
    emoji: "💰",
  },
  Retail: {
    challenges: ["Omnichannel experience", "Inventory management", "Customer personalization", "Supply chain"],
    solutions: ["E-commerce platforms", "POS systems", "Recommendation engines", "Loyalty programs"],
    emoji: "🛍️",
  },
  Manufacturing: {
    challenges: ["Production optimization", "Quality control", "Supply chain visibility", "Predictive maintenance"],
    solutions: ["Industry 4.0", "IoT integration", "ERP systems", "Digital twins", "Quality automation"],
    emoji: "🏭",
  },
  Logistics: {
    challenges: ["Route optimization", "Real-time tracking", "Warehouse efficiency", "Last-mile delivery"],
    solutions: ["Fleet management", "Warehouse automation", "Supply chain platforms", "Route AI"],
    emoji: "🚚",
  },
  Government: {
    challenges: ["Citizen services", "Data security", "Legacy systems", "Transparency"],
    solutions: ["Citizen portals", "Digital ID systems", "Smart city platforms", "Compliance tools"],
    emoji: "🏛️",
  },
  "Real Estate": {
    challenges: ["Property discovery", "Transaction complexity", "Market analytics", "Virtual experiences"],
    solutions: ["PropTech platforms", "Virtual tours", "Property management", "CRM systems"],
    emoji: "🏢",
  },
  Startups: {
    challenges: ["Speed to market", "Limited budget", "Scalability", "Product-market fit"],
    solutions: ["MVP development", "Rapid prototyping", "Growth hacking", "Investor-ready products"],
    emoji: "🚀",
  },
};

export default function Industries() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 tgx-orb" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Globe className="w-4 h-4" />
            Industries We Serve
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            Deep Expertise Across <span className="tgx-gradient-text">Every Industry</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            We bring domain-specific knowledge and proven technology solutions to help businesses in every sector thrive.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {INDUSTRIES.map((industry, i) => {
              const details = industryDetails[industry.name as keyof typeof industryDetails];
              return (
                <RevealSection key={industry.name} delay={i * 60}>
                  <div className="grid lg:grid-cols-3 gap-8 p-8 rounded-2xl bg-gray-50 dark:bg-[#0D1B3E] border border-gray-100 dark:border-white/10">
                    <div>
                      <div className="text-5xl mb-4">{details?.emoji}</div>
                      <h2 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-3">{industry.name}</h2>
                      <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] text-sm leading-relaxed">{industry.desc}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold font-['Sora'] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Key Challenges</h3>
                      <div className="space-y-2">
                        {details?.challenges.map((c) => (
                          <div key={c} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 font-['DM_Sans']">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                            {c}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold font-['Sora'] text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">Our Solutions</h3>
                      <div className="space-y-2">
                        {details?.solutions.map((s) => (
                          <div key={s} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 font-['DM_Sans']">
                            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: industry.color }} />
                            {s}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 tgx-section-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-white mb-4">Ready to Transform Your Industry?</h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8">Let's discuss how TechgroveX can help your business lead in the digital age.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200">
            Start Your Transformation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
