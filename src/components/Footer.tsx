import { useState, FormEvent } from "react";
import { Send, Check, Facebook, Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isJoined, setIsJoined] = useState(false);

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (newsletterEmail && /\S+@\S+\.\S+/.test(newsletterEmail)) {
      setIsJoined(true);
      setNewsletterEmail("");
      setTimeout(() => setIsJoined(false), 4000);
    }
  };

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-dark pt-20 pb-10 text-white border-t border-white/5 relative z-10">
      
      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Upper Big Banner - Lets Connect */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 mb-16 border-b border-white/10 gap-6">
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl tracking-tight">
            Lets Connect <span className="text-brand-orange italic font-light">there</span>
          </h2>
          <button
            onClick={() => handleScrollTo("contact")}
            className="group whitespace-nowrap bg-brand-orange hover:bg-white hover:text-brand-dark text-white px-8 py-4 rounded-full font-display font-semibold text-base transition-all duration-300 shadow-lg shadow-brand-orange/20 cursor-pointer flex items-center gap-2"
          >
            <span>Hire me</span>
            <span className="text-xl transform group-hover:translate-x-1 transition-transform">↗</span>
          </button>
        </div>

        {/* Medium main Grid columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollTo("home")}>
              <div className="w-9 h-9 rounded-full bg-brand-orange flex items-center justify-center text-white font-display font-black text-lg shadow-md">
                J
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight">
                J<span className="text-brand-orange">CREA</span>
              </span>
            </div>

            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              Designing pristine interaction environments that simplify digital scaling and empower modern brand storytelling perfectly.
            </p>

            <div className="flex items-center gap-3">
              <a href="#facebook" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-brand-orange hover:bg-white/10 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#twitter" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-brand-orange hover:bg-white/10 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#instagram" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-brand-orange hover:bg-white/10 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-brand-orange hover:bg-white/10 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#github" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-white/70 hover:text-brand-orange hover:bg-white/10 transition-colors" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links (4 columns spread into 4 cols) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider mb-4">
                Navigation
              </h4>
              <ul className="space-y-3.5 text-xs text-white/60 font-medium">
                <li><button onClick={() => handleScrollTo("home")} className="hover:text-brand-orange transition-colors">Home</button></li>
                <li><button onClick={() => handleScrollTo("about")} className="hover:text-brand-orange transition-colors">About Us</button></li>
                <li><button onClick={() => handleScrollTo("service")} className="hover:text-brand-orange transition-colors">Services</button></li>
                <li><button onClick={() => handleScrollTo("resume")} className="hover:text-brand-orange transition-colors">Work Resume</button></li>
                <li><button onClick={() => handleScrollTo("project")} className="hover:text-brand-orange transition-colors">Project Portfolio</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider mb-4">
                Contact
              </h4>
              <ul className="space-y-3.5 text-xs text-white/60 font-mono">
                <li><span className="text-white/40 block">TELEPHONE</span> +91 7738443636</li>
                <li><span className="text-white/40 block">EMAIL ADDRESS</span> jaycrea36@gmail.com</li>
                <li><span className="text-white/40 block">HOMEPAGE</span> portfolio-jcrea.com</li>
              </ul>
            </div>
          </div>

          {/* Column 3: Newsletter Sign up (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h4 className="font-display font-extrabold text-sm text-white uppercase tracking-wider">
              Get the latest information
            </h4>
            <p className="text-white/60 text-xs leading-relaxed">
              Subscribe to my monthly designer newsletters for UX insights, layout systems, and free resources. No spam.
            </p>

            <form onSubmit={handleNewsletter} className="mt-2">
              <div className="flex items-center bg-white/5 rounded-xl border border-white/10 p-1.5 focus-within:border-brand-orange/60 transition-colors">
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-transparent text-sm text-white px-3 py-2 w-full placeholder-white/40 focus:outline-none"
                />
                
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                    isJoined
                      ? "bg-green-600 text-white"
                      : "bg-brand-orange text-white hover:bg-brand-orange/80"
                  }`}
                >
                  {isJoined ? <Check className="w-5 h-5 animate-scale-up" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
            </form>
          </div>

        </div>

        {/* Bottom Bar: Copyright and legal status */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/40 gap-4">
          <p>© 2026 Jayesh Patil. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#terms" className="hover:text-white transition-colors">User Terms & Conditions</a>
            <span>•</span>
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
