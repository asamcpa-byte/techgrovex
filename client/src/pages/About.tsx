// TechgroveX About Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, CheckCircle, Award, Users, Globe, Target, Eye, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TEAM_MEMBERS, STATS } from "@/lib/data";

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

export default function About() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/manus-storage/about-hero_40d3e8c3.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Award className="w-4 h-4" />
            About TechgroveX
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            We Are <span className="tgx-gradient-text">TechgroveX</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto leading-relaxed">
            A world-class enterprise technology company on a mission to help businesses thrive in the digital age through innovation, expertise, and unwavering commitment to excellence.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl lg:text-4xl font-bold font-['Space_Grotesk'] text-white mb-1">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-sm text-blue-200 font-['DM_Sans']">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-6">
                  Our Story
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-6">
                  From Vision to <span className="tgx-gradient-text">Global Impact</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-4 text-lg">
                  TechgroveX was founded with a singular vision: to make world-class technology accessible to businesses of every size. What started as a small team of passionate engineers has grown into a global technology powerhouse.
                </p>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-4">
                  Over the years, we've delivered 500+ projects across 15+ industries, helping startups launch their first products, SMBs scale their operations, and enterprises transform their digital infrastructure.
                </p>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-8">
                  Today, TechgroveX stands at the intersection of AI innovation, cloud excellence, and digital transformation — equipped with 50+ expert professionals and a proven track record of delivering results that matter.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
                >
                  Work With Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>
            <RevealSection delay={200}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Target, title: "Our Mission", desc: "To empower businesses with cutting-edge technology solutions that drive measurable growth and competitive advantage.", color: "#1E40AF" },
                  { icon: Eye, title: "Our Vision", desc: "To be the world's most trusted technology partner, known for innovation, reliability, and transformative impact.", color: "#06B6D4" },
                  { icon: Heart, title: "Our Values", desc: "Excellence, integrity, innovation, and client success are the pillars that guide every decision we make.", color: "#7C3AED" },
                  { icon: Globe, title: "Global Reach", desc: "With offices and clients across 15+ countries, we deliver world-class solutions with local expertise.", color: "#F59E0B" },
                ].map((item) => (
                  <div key={item.title} className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${item.color}15` }}>
                      <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <h3 className="text-sm font-bold font-['Sora'] text-gray-900 dark:text-white mb-2">{item.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans'] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-4">
                <Users className="w-4 h-4" />
                Leadership Team
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Meet the <span className="tgx-gradient-text">Visionaries</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] max-w-2xl mx-auto">
                Our leadership team brings decades of combined experience from the world's top technology companies.
              </p>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, i) => (
              <RevealSection key={member.name} delay={i * 80}>
                <div className="bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover text-center">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold font-['Space_Grotesk'] mx-auto mb-4 shadow-lg shadow-blue-500/30">
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-1">{member.name}</h3>
                  <div className="text-blue-600 dark:text-blue-400 text-sm font-semibold font-['DM_Sans'] mb-2">{member.role}</div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans']">{member.expertise}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Core <span className="tgx-gradient-text">Values</span>
              </h2>
            </div>
          </RevealSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Excellence", desc: "We pursue perfection in every line of code, every design decision, and every client interaction.", emoji: "⭐" },
              { title: "Innovation", desc: "We embrace emerging technologies and creative thinking to deliver solutions that set new standards.", emoji: "💡" },
              { title: "Integrity", desc: "Transparency, honesty, and ethical business practices are non-negotiable in everything we do.", emoji: "🤝" },
              { title: "Impact", desc: "We measure success by the tangible business outcomes we create for our clients.", emoji: "🚀" },
            ].map((value, i) => (
              <RevealSection key={value.title} delay={i * 80}>
                <div className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-8 border border-gray-100 dark:border-white/10 tgx-card-hover text-center">
                  <div className="text-4xl mb-4">{value.emoji}</div>
                  <h3 className="text-xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-3">{value.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed">{value.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-2">
                Certifications & Partnerships
              </h2>
            </div>
          </RevealSection>
          <div className="flex flex-wrap justify-center gap-4">
            {["AWS Certified Partner", "Google Cloud Partner", "Microsoft Gold Partner", "ISO 27001 Certified", "ISO 9001 Certified", "SOC 2 Compliant", "GDPR Compliant", "HIPAA Compliant"].map((cert) => (
              <div key={cert} className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#0D1B3E] border border-gray-200 dark:border-white/10 text-sm font-['DM_Sans'] text-gray-700 dark:text-gray-300 shadow-sm">
                <CheckCircle className="w-4 h-4 text-blue-500" />
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
