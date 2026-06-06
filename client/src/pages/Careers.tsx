// TechgroveX Careers Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Briefcase, MapPin, Clock, Users, Zap, Heart, Globe } from "lucide-react";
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

const openings = [
  { title: "Senior Full-Stack Engineer", dept: "Engineering", location: "Remote / USA", type: "Full-time", color: "#1E40AF", skills: ["React", "Node.js", "TypeScript", "AWS"] },
  { title: "AI/ML Engineer", dept: "AI Research", location: "Remote / India", type: "Full-time", color: "#8B5CF6", skills: ["Python", "TensorFlow", "PyTorch", "LLMs"] },
  { title: "Cloud Solutions Architect", dept: "Cloud", location: "Remote / UK", type: "Full-time", color: "#0891B2", skills: ["AWS", "Azure", "Kubernetes", "Terraform"] },
  { title: "DevOps Engineer", dept: "Infrastructure", location: "Remote", type: "Full-time", color: "#F59E0B", skills: ["Docker", "Kubernetes", "CI/CD", "Monitoring"] },
  { title: "Product Manager", dept: "Product", location: "Remote / UAE", type: "Full-time", color: "#059669", skills: ["Agile", "Roadmapping", "Analytics", "Stakeholder Management"] },
  { title: "UI/UX Designer", dept: "Design", location: "Remote", type: "Full-time", color: "#DC2626", skills: ["Figma", "Design Systems", "User Research", "Prototyping"] },
  { title: "Digital Marketing Specialist", dept: "Marketing", location: "Remote", type: "Full-time", color: "#7C3AED", skills: ["SEO", "PPC", "Content Marketing", "Analytics"] },
  { title: "Cyber Security Engineer", dept: "Security", location: "Remote / USA", type: "Full-time", color: "#B91C1C", skills: ["Penetration Testing", "SIEM", "SOC", "Compliance"] },
];

const benefits = [
  { icon: Globe, title: "Remote-First", desc: "Work from anywhere in the world. We have team members in 20+ countries.", color: "#1E40AF" },
  { icon: Zap, title: "Cutting-Edge Tech", desc: "Work with the latest AI, cloud, and development technologies.", color: "#8B5CF6" },
  { icon: Users, title: "World-Class Team", desc: "Collaborate with brilliant engineers, designers, and strategists.", color: "#059669" },
  { icon: Heart, title: "Great Benefits", desc: "Competitive salary, health insurance, learning budget, and more.", color: "#DC2626" },
  { icon: Briefcase, title: "Career Growth", desc: "Clear growth paths, mentorship programs, and leadership opportunities.", color: "#F59E0B" },
  { icon: Clock, title: "Flexible Hours", desc: "Flexible working hours that respect your work-life balance.", color: "#0891B2" },
];

export default function Careers() {
  const [activeFilter, setActiveFilter] = useState("All");
  const departments = ["All", "Engineering", "AI Research", "Cloud", "Infrastructure", "Product", "Design", "Marketing", "Security"];
  const filtered = activeFilter === "All" ? openings : openings.filter(o => o.dept === activeFilter);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/15 tgx-orb" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Briefcase className="w-4 h-4" />
            Join Our Team
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            Build the Future <span className="tgx-gradient-text">With Us</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            Join a world-class team of innovators, engineers, and problem-solvers on a mission to transform businesses through technology.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Why <span className="tgx-gradient-text">TechgroveX</span>?
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <RevealSection key={b.title} delay={i * 80}>
                <div className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${b.color}15` }}>
                    <b.icon className="w-6 h-6" style={{ color: b.color }} />
                  </div>
                  <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-2">{b.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed">{b.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Open <span className="tgx-gradient-text">Positions</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans']">
                {openings.length} positions available across all departments
              </p>
            </div>
          </RevealSection>

          <div className="flex gap-2 overflow-x-auto pb-3 mb-8">
            {departments.map((d) => (
              <button key={d} onClick={() => setActiveFilter(d)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium font-['DM_Sans'] transition-all duration-200 ${activeFilter === d ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "bg-white dark:bg-[#0D1B3E] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-400"}`}>
                {d}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((job, i) => (
              <RevealSection key={job.title} delay={i * 60}>
                <div className="bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white">{job.title}</h3>
                        <span className="text-xs px-2.5 py-1 rounded-full font-['DM_Sans'] font-medium" style={{ backgroundColor: `${job.color}15`, color: job.color }}>
                          {job.dept}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 font-['DM_Sans'] mb-3">
                        <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{job.type}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {job.skills.map((s) => (
                          <span key={s} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-white/10 text-gray-600 dark:text-gray-400 font-['DM_Sans']">{s}</span>
                        ))}
                      </div>
                    </div>
                    <Link
                      href="/contact"
                      className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] text-sm shadow-lg shadow-blue-500/20 hover:-translate-y-0.5 transition-all duration-200"
                    >
                      Apply Now
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 tgx-section-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-white mb-4">Don't See Your Role?</h2>
          <p className="text-gray-300 font-['DM_Sans'] mb-8">
            We're always looking for exceptional talent. Send us your resume and let's explore how you can contribute to our mission.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200">
            Send Your Resume <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
      <Footer />
    </div>
  );
}
