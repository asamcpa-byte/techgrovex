// TechgroveX Blog Page — Luminous Gradient Design
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, BookOpen, Clock, User } from "lucide-react";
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

const posts = [
  { title: "The Future of AI in Enterprise Software Development", category: "AI/ML", readTime: "8 min", author: "David Kim", date: "Jun 2, 2026", color: "#8B5CF6", emoji: "🤖", excerpt: "Explore how generative AI, LLMs, and intelligent automation are reshaping how enterprises build, deploy, and maintain software systems." },
  { title: "Cloud Migration Best Practices for 2026", category: "Cloud", readTime: "6 min", author: "Priya Nair", date: "May 28, 2026", color: "#0891B2", emoji: "☁️", excerpt: "A comprehensive guide to planning and executing cloud migrations with zero downtime, optimal cost efficiency, and enhanced security." },
  { title: "Building Scalable Microservices Architecture", category: "Development", readTime: "10 min", author: "Marcus Johnson", date: "May 20, 2026", color: "#1E40AF", emoji: "⚙️", excerpt: "Deep dive into microservices design patterns, service mesh implementation, and best practices for building resilient distributed systems." },
  { title: "Digital Transformation: A CEO's Roadmap", category: "Strategy", readTime: "7 min", author: "Alex Rodriguez", date: "May 15, 2026", color: "#059669", emoji: "🗺️", excerpt: "Strategic framework for C-suite executives navigating digital transformation — from vision to execution to measurable ROI." },
  { title: "Cybersecurity in the Age of AI Threats", category: "Security", readTime: "9 min", author: "Marcus Johnson", date: "May 10, 2026", color: "#DC2626", emoji: "🛡️", excerpt: "How AI is both creating new cybersecurity threats and enabling more sophisticated defenses. What every CISO needs to know." },
  { title: "React vs Next.js: Choosing the Right Framework", category: "Development", readTime: "5 min", author: "David Kim", date: "May 5, 2026", color: "#06B6D4", emoji: "⚛️", excerpt: "A practical comparison of React and Next.js for enterprise applications — performance, SEO, developer experience, and scalability." },
  { title: "Machine Learning for Business: Beyond the Hype", category: "AI/ML", readTime: "8 min", author: "Priya Nair", date: "Apr 28, 2026", color: "#7C3AED", emoji: "📊", excerpt: "Practical applications of machine learning that deliver real business value — from predictive analytics to intelligent automation." },
  { title: "DevOps Culture: Building High-Performing Engineering Teams", category: "DevOps", readTime: "6 min", author: "Marcus Johnson", date: "Apr 20, 2026", color: "#F59E0B", emoji: "🔄", excerpt: "How to build a DevOps culture that accelerates delivery, improves quality, and creates happier, more productive engineering teams." },
  { title: "The Complete Guide to API Design", category: "Development", readTime: "12 min", author: "David Kim", date: "Apr 15, 2026", color: "#1E40AF", emoji: "🔌", excerpt: "Best practices for designing RESTful and GraphQL APIs that are secure, scalable, well-documented, and developer-friendly." },
];

const categories = ["All", "AI/ML", "Cloud", "Development", "Strategy", "Security", "DevOps"];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? posts : posts.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-violet-600/10 tgx-orb" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <BookOpen className="w-4 h-4" />
            Tech Insights Blog
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            Technology <span className="tgx-gradient-text">Insights</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            Expert perspectives on AI, cloud computing, software development, and digital transformation from the TechgroveX team.
          </p>
        </div>
      </section>

      <section className="py-8 bg-gray-50 dark:bg-[#0A0F1E] border-b border-gray-100 dark:border-white/10 sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button key={c} onClick={() => setActiveCategory(c)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium font-['DM_Sans'] transition-all duration-200 ${activeCategory === c ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30" : "bg-white dark:bg-[#0D1B3E] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10 hover:border-blue-300 hover:text-blue-600 dark:hover:text-blue-400"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post, i) => (
              <RevealSection key={post.title} delay={i * 60}>
                <div className="group bg-white dark:bg-[#0D1B3E] rounded-2xl border border-gray-100 dark:border-white/10 tgx-card-hover overflow-hidden h-full flex flex-col cursor-pointer">
                  <div className="h-40 flex items-center justify-center text-5xl" style={{ background: `linear-gradient(135deg, ${post.color}15, ${post.color}30)` }}>
                    {post.emoji}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full font-['DM_Sans'] font-medium" style={{ backgroundColor: `${post.color}15`, color: post.color }}>
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-400 font-['DM_Sans']">{post.date}</span>
                    </div>
                    <h3 className="text-base font-bold font-['Sora'] text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm font-['DM_Sans'] leading-relaxed flex-1 mb-4">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-400 font-['DM_Sans']">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime} read
                      </div>
                    </div>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
            Stay Ahead of the <span className="tgx-gradient-text">Curve</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] mb-8">
            Get weekly insights on AI, cloud, and software development delivered to your inbox.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input type="email" placeholder="your@email.com" className="flex-1 px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#0D1B3E] text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 font-['DM_Sans']" />
            <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
