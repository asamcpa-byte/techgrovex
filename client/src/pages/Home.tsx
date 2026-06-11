// TechgroveX Home Page — Luminous Gradient Design
// Hero, Stats, Services, Tech Stack, Industries, Process, Testimonials, CTA

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight, Play, CheckCircle, Star, Globe, Users, Code, Award,
  Brain, Cloud, Smartphone, TrendingUp, Shield, Zap, Settings,
  ChevronRight, Quote
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES, STATS, TESTIMONIALS, PROCESS_STEPS, INDUSTRIES, TECHNOLOGIES } from "@/lib/data";

// Animated counter hook
function useCounter(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

// Scroll reveal hook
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

// Particle canvas component
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; r: number; alpha: number }> = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.6 + 0.2,
      });
    }
    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${p.alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(96, 165, 250, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", handleResize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

function StatCard({ stat, delay, visible }: { stat: typeof STATS[0]; delay: number; visible: boolean }) {
  const count = useCounter(stat.value, 2000, visible);
  return (
    <div
      className="text-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${delay}ms`,
      }}
    >
      <div className="text-4xl lg:text-5xl font-bold font-['Space_Grotesk'] text-white mb-1">
        {count}{stat.suffix}
      </div>
      <div className="text-sm text-blue-200 font-['DM_Sans']">{stat.label}</div>
    </div>
  );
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

export default function Home() {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsVisible(true); },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const featuredServices = SERVICES.slice(0, 9);
  const techCategories = [
    { label: "Frontend", items: TECHNOLOGIES.frontend.slice(0, 5) },
    { label: "Backend", items: TECHNOLOGIES.backend.slice(0, 5) },
    { label: "Cloud", items: TECHNOLOGIES.cloud.slice(0, 5) },
    { label: "AI/ML", items: TECHNOLOGIES.ai.slice(0, 5) },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden tgx-hero-mesh">
        <ParticleCanvas />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/20 tgx-orb" style={{ animationDelay: "0s" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/15 tgx-orb" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full bg-violet-600/10 tgx-orb" style={{ animationDelay: "1.5s" }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Award-Winning Enterprise Technology Company
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-['Sora'] text-white leading-tight mb-6">
              Building{" "}
              <span className="tgx-gradient-text">Intelligent</span>
              <br />
              Digital Experiences
              <br />
              <span className="text-gray-300">That Drive Growth</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-300 font-['DM_Sans'] leading-relaxed mb-10 max-w-2xl">
              Helping startups, SMBs, and enterprises accelerate growth through software development, AI solutions, cloud technologies, digital marketing, and business automation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-green-600 to-green-500 text-black font-semibold font-['Sora'] text-lg shadow-2xl shadow-green-500/40 hover:shadow-green-500/60 hover:-translate-y-1 transition-all duration-200"
                style={{backgroundColor: '#00CC00', color: '#1a1a1a'}}
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-semibold font-['Sora'] text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-200"
              >
                <Play className="w-5 h-5" />
                Explore Services
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12">
              {["ISO Certified", "AWS Partner", "Google Cloud Partner", "Microsoft Partner"].map((badge) => (
                <div key={badge} className="flex items-center gap-2 text-gray-400 text-sm font-['DM_Sans']">
                  <CheckCircle className="w-4 h-4 text-cyan-400" />
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden xl:block overflow-hidden">
          <img
            src="/manus-storage/hero-bg_f1140d1f.png"
            alt="TechgroveX Technology"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050B1F] via-[#050B1F]/60 to-transparent" />
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs font-['DM_Sans']">
          <span>Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── STATS ── */}
      <div ref={statsRef}>
        <section className="py-16 bg-gradient-to-r from-blue-900 to-blue-800 dark:from-blue-950 dark:to-blue-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {STATS.map((stat, i) => (
                <StatCard key={stat.label} stat={stat} delay={i * 100} visible={statsVisible} />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ── SERVICES ── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-['DM_Sans'] mb-4">
                <Code className="w-4 h-4" />
                Our Services
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Everything You Need to{" "}
                <span className="tgx-gradient-text">Scale & Succeed</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 font-['DM_Sans'] max-w-2xl mx-auto">
                From AI-powered applications to cloud infrastructure — we deliver end-to-end technology solutions that drive measurable business growth.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <RevealSection key={service.slug} delay={i * 60}>
                <Link href={`/services/${service.slug}`}>
                  <div className="group bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover cursor-pointer h-full flex flex-col">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${service.color}15` }}
                    >
                      <div style={{ color: service.color }}>
                        {service.slug === "artificial-intelligence-solutions" || service.slug === "machine-learning-solutions" ? <Brain className="w-6 h-6" /> :
                         service.slug.includes("cloud") || service.slug.includes("aws") || service.slug.includes("azure") || service.slug.includes("google-cloud") ? <Cloud className="w-6 h-6" /> :
                         service.slug === "mobile-app-development" ? <Smartphone className="w-6 h-6" /> :
                         service.slug === "digital-marketing-seo" ? <TrendingUp className="w-6 h-6" /> :
                         service.slug === "cyber-security-solutions" ? <Shield className="w-6 h-6" /> :
                         service.slug === "web-design-development" ? <Globe className="w-6 h-6" /> :
                         service.slug === "devops-services" ? <Zap className="w-6 h-6" /> :
                         service.slug.includes("erp") || service.slug.includes("crm") || service.slug.includes("consulting") ? <Settings className="w-6 h-6" /> :
                         <Code className="w-6 h-6" />}
                      </div>
                    </div>
                    <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed flex-1 mb-4">
                      {service.shortDesc}
                    </p>
                    <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-semibold font-['DM_Sans'] group-hover:gap-2 transition-all">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-200"
            >
              View All {SERVICES.length} Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── ABOUT / MISSION ── */}
      <section className="py-24 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-6">
                  <Award className="w-4 h-4" />
                  About TechgroveX
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-6 leading-tight">
                  Your Partner in{" "}
                  <span className="tgx-gradient-text">Digital Excellence</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-6 text-lg">
                  TechgroveX is a world-class enterprise technology company that combines deep technical expertise with strategic business thinking. We don't just build software — we engineer competitive advantages.
                </p>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-8">
                  With 500+ successful projects across 15+ industries, our team of 50+ experts delivers solutions that scale, perform, and drive measurable ROI for startups, SMBs, and Fortune 500 enterprises alike.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    "AI-First Development Approach",
                    "Agile & Transparent Process",
                    "24/7 Dedicated Support",
                    "On-Time, On-Budget Delivery",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300 font-['DM_Sans']">
                      <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </div>
                  ))}
                </div>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
                >
                  Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>
            <RevealSection delay={200}>
              <div className="relative">
                <img
                  src="/manus-storage/about-hero_40d3e8c3.png"
                  alt="TechgroveX Global Team"
                  className="w-full rounded-2xl shadow-2xl shadow-blue-900/20"
                />
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-[#0D1B3E] rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold font-['Space_Grotesk'] text-gray-900 dark:text-white">15+</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">Countries Served</div>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 bg-white dark:bg-[#0D1B3E] rounded-2xl p-4 shadow-xl border border-gray-100 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold font-['Space_Grotesk'] text-gray-900 dark:text-white">4.9/5</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">Client Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-['DM_Sans'] mb-4">
                <Code className="w-4 h-4" />
                Technology Stack
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Built with{" "}
                <span className="tgx-gradient-text">World-Class Technologies</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] max-w-2xl mx-auto">
                We leverage the most powerful, battle-tested technologies to build solutions that scale to millions of users.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {techCategories.map((cat, ci) => (
              <RevealSection key={cat.label} delay={ci * 100}>
                <div className="bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover">
                  <h3 className="text-sm font-semibold font-['Sora'] text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-4">{cat.label}</h3>
                  <div className="space-y-2">
                    {cat.items.map((tech) => (
                      <div key={tech} className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm font-['DM_Sans']">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/technologies" className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold font-['DM_Sans'] hover:gap-3 transition-all">
              View Full Technology Stack <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ── */}
      <section className="py-24 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-sm font-['DM_Sans'] mb-4">
                <Globe className="w-4 h-4" />
                Industries We Serve
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Deep Domain Expertise Across{" "}
                <span className="tgx-gradient-text">Every Industry</span>
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {INDUSTRIES.map((ind, i) => (
              <RevealSection key={ind.name} delay={i * 60}>
                <Link href="/industries">
                  <div className="group bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover cursor-pointer">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 text-2xl transition-transform group-hover:scale-110"
                      style={{ backgroundColor: `${ind.color}15` }}
                    >
                      <span>
                        {ind.name === "Healthcare" ? "🏥" :
                         ind.name === "Education" ? "🎓" :
                         ind.name === "Finance" ? "💰" :
                         ind.name === "Retail" ? "🛍️" :
                         ind.name === "Manufacturing" ? "🏭" :
                         ind.name === "Logistics" ? "🚚" :
                         ind.name === "Government" ? "🏛️" :
                         ind.name === "Real Estate" ? "🏢" : "🚀"}
                      </span>
                    </div>
                    <h3 className="text-base font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                      {ind.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-xs font-['DM_Sans'] leading-relaxed">
                      {ind.desc}
                    </p>
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── AI SECTION ── */}
      <section className="py-24 tgx-section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="/manus-storage/ai-solutions_15fd5195.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/50 border border-blue-700/50 text-blue-300 text-sm font-['DM_Sans'] mb-6">
                  <Brain className="w-4 h-4" />
                  AI & Machine Learning
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Sora'] text-white mb-6 leading-tight">
                  The Future is{" "}
                  <span className="tgx-gradient-text">AI-Powered</span>
                </h2>
                <p className="text-gray-300 font-['DM_Sans'] leading-relaxed mb-8 text-lg">
                  We build custom AI solutions that transform how businesses operate — from intelligent automation and predictive analytics to natural language processing and computer vision.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    { title: "Custom AI Models", desc: "Trained on your data for your specific use case" },
                    { title: "LLM Integration", desc: "GPT-4, Claude, and open-source model integration" },
                    { title: "MLOps & Deployment", desc: "Production-ready AI with monitoring and retraining" },
                  ].map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                      </div>
                      <div>
                        <div className="text-white font-semibold font-['Sora'] text-sm">{item.title}</div>
                        <div className="text-gray-400 text-sm font-['DM_Sans']">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/services/artificial-intelligence-solutions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-600 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
                >
                  Explore AI Solutions
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>
            <RevealSection delay={200}>
              <img
                src="/manus-storage/ai-solutions_15fd5195.png"
                alt="AI Solutions"
                className="w-full rounded-2xl shadow-2xl shadow-blue-900/50 tgx-float"
              />
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-4">
                <Settings className="w-4 h-4" />
                Our Process
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                A Proven Path to{" "}
                <span className="tgx-gradient-text">Digital Success</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] max-w-2xl mx-auto">
                Our battle-tested 7-step process ensures every project is delivered on time, on budget, and beyond expectations.
              </p>
            </div>
          </RevealSection>

          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300 dark:via-blue-700 to-transparent" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6">
              {PROCESS_STEPS.map((step, i) => (
                <RevealSection key={step.step} delay={i * 80}>
                  <div className="flex flex-col items-center text-center group">
                    <div className="relative mb-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow">
                        <span className="text-white font-bold text-xl font-['Space_Grotesk']">{step.step}</span>
                      </div>
                    </div>
                    <h3 className="text-sm font-bold font-['Sora'] text-gray-900 dark:text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans'] leading-relaxed">{step.desc}</p>
                  </div>
                </RevealSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-sm font-['DM_Sans'] mb-4">
                <Star className="w-4 h-4" />
                Client Testimonials
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Trusted by{" "}
                <span className="tgx-gradient-text">200+ Companies</span>
              </h2>
            </div>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <RevealSection key={t.name} delay={i * 80}>
                <div className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover h-full flex flex-col">
                  <Quote className="w-8 h-8 text-blue-500/30 mb-4" />
                  <p className="text-gray-700 dark:text-gray-300 font-['DM_Sans'] text-sm leading-relaxed flex-1 mb-6">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-sm font-['Space_Grotesk']">
                      {t.name.split(" ").map((n: string) => n[0]).join("")}
                    </div>
                    <div>
                      <div className="text-sm font-semibold font-['Sora'] text-gray-900 dark:text-white">{t.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">{t.role}</div>
                    </div>
                    <div className="ml-auto flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOUD SECTION ── */}
      <section className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <RevealSection>
              <img
                src="/manus-storage/cloud-solutions_a50a99e8.png"
                alt="Cloud Solutions"
                className="w-full rounded-2xl shadow-2xl shadow-blue-900/20"
              />
            </RevealSection>
            <RevealSection delay={200}>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-6">
                  <Cloud className="w-4 h-4" />
                  Cloud Solutions
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-6 leading-tight">
                  Scale Infinitely with{" "}
                  <span className="tgx-gradient-text">Cloud Excellence</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] leading-relaxed mb-8">
                  We design, migrate, and manage cloud infrastructure across AWS, Azure, and Google Cloud — ensuring maximum performance, security, and cost optimization for your business.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  {[
                    { name: "AWS", color: "#FF9900" },
                    { name: "Azure", color: "#0078D4" },
                    { name: "GCP", color: "#4285F4" },
                  ].map((cloud) => (
                    <div
                      key={cloud.name}
                      className="flex items-center justify-center py-3 px-4 rounded-xl border-2 font-bold font-['Space_Grotesk'] text-sm"
                      style={{ borderColor: `${cloud.color}40`, color: cloud.color, backgroundColor: `${cloud.color}08` }}
                    >
                      {cloud.name}
                    </div>
                  ))}
                </div>
                <Link
                  href="/services/cloud-solutions"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
                >
                  Explore Cloud Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 tgx-section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="/manus-storage/digital-transform_c267a77b.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-600/10 tgx-orb" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 tgx-orb" style={{ animationDelay: "2s" }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <RevealSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-8">
              <Zap className="w-4 h-4" />
              Ready to Transform?
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6 leading-tight">
              Let's Build Something{" "}
              <span className="tgx-gradient-text">Extraordinary</span>
            </h2>
            <p className="text-xl text-gray-300 font-['DM_Sans'] mb-10 max-w-2xl mx-auto">
              Join 200+ companies that trust TechgroveX to deliver world-class technology solutions. Your success story starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold font-['Sora'] text-lg shadow-2xl shadow-blue-500/40 hover:shadow-blue-500/60 hover:-translate-y-1 transition-all duration-200"
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl border-2 border-white/30 text-white font-bold font-['Sora'] text-lg hover:bg-white/10 hover:border-white/50 transition-all duration-200"
              >
                View Our Work
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
