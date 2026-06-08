// TechgroveX Contact Page — Luminous Gradient Design with Database Integration
import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Clock, CheckCircle, Send, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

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

const offices = [
  { city: "New York, USA", address: "123 Tech Avenue, Manhattan, NY 10001", phone: "+1 (212) 555-0100", email: "usa@techgrovex.com", flag: "🇺🇸" },
  { city: "London, UK", address: "45 Innovation Street, London, EC2A 1NT", phone: "+44 20 7946 0100", email: "uk@techgrovex.com", flag: "🇬🇧" },
  { city: "Bangalore, India", address: "78 Tech Park, Whitefield, Bangalore 560066", phone: "+91 80 4567 8900", email: "india@techgrovex.com", flag: "🇮🇳" },
  { city: "Dubai, UAE", address: "Business Bay, Dubai, UAE", phone: "+971 4 123 4567", email: "uae@techgrovex.com", flag: "🇦🇪" },
];

const services = [
  "Web Development", "Mobile App Development", "AI Solutions", "Cloud Services",
  "Digital Marketing", "ERP Solutions", "Cyber Security", "DevOps", "Other",
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "", email: "", phone: "", company: "", service: "", message: "", submitted: false, error: "",
  });

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      toast.success("Thank you! We'll be in touch within 24 hours.");
      setFormState(prev => ({ ...prev, submitted: true }));
      setTimeout(() => {
        setFormState(prev => ({ ...prev, submitted: false, name: "", email: "", phone: "", company: "", service: "", message: "", error: "" }));
      }, 5000);
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit form. Please try again.");
      setFormState(prev => ({ ...prev, error: error.message || "Submission failed" }));
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value, error: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formState.name || !formState.email || !formState.service || !formState.message) {
      setFormState(prev => ({ ...prev, error: "Please fill in all required fields" }));
      return;
    }

    submitMutation.mutate({
      name: formState.name,
      email: formState.email,
      phone: formState.phone || undefined,
      company: formState.company || undefined,
      service: formState.service,
      message: formState.message,
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F]">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 tgx-section-dark overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-600/15 tgx-orb" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 tgx-orb" style={{ animationDelay: "2s" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-300 text-sm font-['DM_Sans'] mb-6">
            <Mail className="w-4 h-4" />
            Get In Touch
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-['Sora'] text-white mb-6">
            Let's Build Something <span className="tgx-gradient-text">Great</span>
          </h1>
          <p className="text-xl text-gray-300 font-['DM_Sans'] max-w-3xl mx-auto">
            Ready to transform your business? Our experts are here to help. Get a free consultation and detailed proposal within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white dark:bg-[#050B1F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Info */}
            <div className="lg:col-span-2">
              <RevealSection>
                <div>
                  <h2 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-6">
                    Get in <span className="tgx-gradient-text">Touch</span>
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] mb-8 leading-relaxed">
                    Whether you have a project in mind, need technical advice, or just want to explore how TechgroveX can help your business — we'd love to hear from you.
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#0D1B3E] border border-gray-100 dark:border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">Email Us</div>
                        <a href="mailto:hello@techgrovex.com" className="text-gray-900 dark:text-white font-semibold font-['DM_Sans'] text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          hello@techgrovex.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#0D1B3E] border border-gray-100 dark:border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">Call Us</div>
                        <a href="tel:+12345678900" className="text-gray-900 dark:text-white font-semibold font-['DM_Sans'] text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          +1 (234) 567-8900
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#0D1B3E] border border-gray-100 dark:border-white/10">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans']">Response Time</div>
                        <div className="text-gray-900 dark:text-white font-semibold font-['DM_Sans'] text-sm">Within 24 hours</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {["Free initial consultation", "Detailed project proposal in 48 hours", "No commitment required", "NDA available on request"].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 font-['DM_Sans']">
                        <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </RevealSection>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <RevealSection delay={150}>
                <div className="bg-gray-50 dark:bg-[#0D1B3E] rounded-2xl p-8 border border-gray-100 dark:border-white/10">
                  {formState.submitted ? (
                    <div className="text-center py-12">
                      <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-2xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-3">Message Sent!</h3>
                      <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans']">
                        Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      {formState.error && (
                        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                          <p className="text-sm text-red-700 dark:text-red-300 font-['DM_Sans']">{formState.error}</p>
                        </div>
                      )}

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Full Name *</label>
                          <input type="text" name="name" value={formState.name} onChange={handleChange} placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans']" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Email Address *</label>
                          <input type="email" name="email" value={formState.email} onChange={handleChange} placeholder="john@company.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans']" />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Phone Number</label>
                          <input type="tel" name="phone" value={formState.phone} onChange={handleChange} placeholder="+1 (555) 123-4567" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans']" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Company Name</label>
                          <input type="text" name="company" value={formState.company} onChange={handleChange} placeholder="Your Company" className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans']" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Service of Interest *</label>
                        <select name="service" value={formState.service} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans']">
                          <option value="">Select a service...</option>
                          {services.map(svc => <option key={svc} value={svc}>{svc}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2 font-['Sora']">Message *</label>
                        <textarea name="message" value={formState.message} onChange={handleChange} placeholder="Tell us about your project, requirements, or any questions you have..." rows={5} className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-[#050B1F] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 font-['DM_Sans'] resize-none" />
                      </div>

                      <button type="submit" disabled={submitMutation.isPending} className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold font-['Sora'] text-lg shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                        {submitMutation.isPending ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Send Message
                          </>
                        )}
                      </button>

                      <p className="text-xs text-gray-500 dark:text-gray-400 font-['DM_Sans'] text-center">
                        We respect your privacy. Your information will only be used to contact you about your inquiry.
                      </p>
                    </form>
                  )}
                </div>
              </RevealSection>
            </div>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-24 bg-gray-50 dark:bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-['DM_Sans'] mb-4">
                <MapPin className="w-4 h-4" />
                Our Offices
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
                Connect With Us <span className="tgx-gradient-text">Globally</span>
              </h2>
            </div>
          </RevealSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office, i) => (
              <RevealSection key={office.city} delay={i * 80}>
                <div className="bg-white dark:bg-[#0D1B3E] rounded-2xl p-6 border border-gray-100 dark:border-white/10 tgx-card-hover">
                  <div className="text-3xl mb-4">{office.flag}</div>
                  <h3 className="text-lg font-bold font-['Sora'] text-gray-900 dark:text-white mb-3">{office.city}</h3>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400 font-['DM_Sans']">
                    <p>{office.address}</p>
                    <a href={`tel:${office.phone}`} className="text-blue-600 dark:text-blue-400 hover:underline block">{office.phone}</a>
                    <a href={`mailto:${office.email}`} className="text-blue-600 dark:text-blue-400 hover:underline block">{office.email}</a>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
