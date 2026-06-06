// TechgroveX Footer — Luminous Gradient Design
// Premium dark footer with links, social, and newsletter

import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Youtube, ArrowRight } from "lucide-react";

const footerLinks = {
  services: [
    { label: "Web Development", href: "/services/web-design-development" },
    { label: "Mobile Apps", href: "/services/mobile-app-development" },
    { label: "AI Solutions", href: "/services/artificial-intelligence-solutions" },
    { label: "Cloud Services", href: "/services/cloud-solutions" },
    { label: "Digital Marketing", href: "/services/digital-marketing-seo" },
    { label: "ERP Solutions", href: "/services/erp-solutions" },
    { label: "Cyber Security", href: "/services/cyber-security-solutions" },
    { label: "DevOps", href: "/services/devops-services" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  technologies: [
    { label: "React & Next.js", href: "/technologies" },
    { label: "Node.js & Python", href: "/technologies" },
    { label: "AWS & Azure", href: "/technologies" },
    { label: "AI & Machine Learning", href: "/technologies" },
    { label: "DevOps & CI/CD", href: "/technologies" },
    { label: "Cyber Security", href: "/technologies" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#050B1F] text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-['Sora'] mb-3">
                Let's Build Something{" "}
                <span className="tgx-gradient-text">Extraordinary</span>
              </h2>
              <p className="text-gray-400 text-lg font-['DM_Sans']">
                Ready to transform your business with cutting-edge technology?
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-200 whitespace-nowrap"
              >
                Book Free Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="flex items-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-semibold font-['Sora'] hover:bg-white/10 transition-all duration-200 whitespace-nowrap"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg font-['Space_Grotesk']">T</span>
              </div>
              <span className="font-bold text-xl font-['Sora']">
                Techgrove<span className="tgx-gradient-text">X</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 font-['DM_Sans'] max-w-xs">
              A world-class enterprise technology company delivering AI solutions, cloud services, custom software, and digital transformation for businesses globally.
            </p>
            <div className="space-y-3">
              <a href="mailto:hello@techgrovex.com" className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors text-sm font-['DM_Sans']">
                <Mail className="w-4 h-4 text-blue-500 flex-shrink-0" />
                hello@techgrovex.com
              </a>
              <a href="tel:+1234567890" className="flex items-center gap-3 text-gray-400 hover:text-blue-400 transition-colors text-sm font-['DM_Sans']">
                <Phone className="w-4 h-4 text-blue-500 flex-shrink-0" />
                +1 (234) 567-8900
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm font-['DM_Sans']">
                <MapPin className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <span>Global Offices: USA, UK, India, UAE</span>
              </div>
            </div>
            {/* Social */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-900/20 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold font-['Sora'] mb-5 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-['DM_Sans']">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold font-['Sora'] mb-5 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-['DM_Sans']">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="text-white font-semibold font-['Sora'] mb-5 text-sm uppercase tracking-wider">Technologies</h4>
            <ul className="space-y-2.5">
              {footerLinks.technologies.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-blue-400 transition-colors text-sm font-['DM_Sans']">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-white font-semibold font-['Sora'] mb-3 text-sm uppercase tracking-wider">Newsletter</h4>
              <p className="text-gray-400 text-xs mb-3 font-['DM_Sans']">Get tech insights delivered weekly.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 font-['DM_Sans']"
                />
                <button className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 transition-colors">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm font-['DM_Sans']">
            © {new Date().getFullYear()} TechgroveX. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors font-['DM_Sans']">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
