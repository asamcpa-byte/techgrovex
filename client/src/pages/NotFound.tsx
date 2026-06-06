// TechgroveX 404 Page — Luminous Gradient Design
import { Link } from "wouter";
import { ArrowLeft, Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050B1F] flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-lg">
          <div className="text-[120px] font-bold font-['Space_Grotesk'] leading-none tgx-gradient-text mb-4">
            404
          </div>
          <h1 className="text-3xl font-bold font-['Sora'] text-gray-900 dark:text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 font-['DM_Sans'] mb-8 text-lg">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 text-white font-semibold font-['Sora'] shadow-lg shadow-blue-500/30 hover:-translate-y-1 transition-all duration-200"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-gray-200 dark:border-white/20 text-gray-700 dark:text-gray-300 font-semibold font-['Sora'] hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200"
            >
              <ArrowLeft className="w-5 h-5" />
              Contact Support
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
