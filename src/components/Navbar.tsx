import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active link detection
      const sections = ["home", "about", "service", "resume", "project", "contact", "blog"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Service", id: "service" },
    { label: "Resume", id: "resume" },
    { label: "Project", id: "project" },
    { label: "Blog", id: "blog" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 py-4 ${
        isScrolled
          ? "bg-white/95 dark:bg-brand-dark/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Side: Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick("home")}>
          <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center text-white font-display font-black text-xl tracking-tight shadow-md shadow-brand-orange/20">
            J
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-brand-dark">
            J<span className="text-brand-orange">CREA</span>
          </span>
        </div>

        {/* Center Side: Nav Links (Desktop) */}
        <div className="hidden lg:flex items-center gap-1 bg-brand-dark/5 p-1.5 rounded-full border border-brand-dark/10 backdrop-blur-sm">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                activeSection === link.id
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/20"
                  : "text-brand-dark/70 hover:text-brand-dark hover:bg-brand-dark/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Side: CTA Button (Desktop) */}
        <div className="hidden sm:block">
          <button
            onClick={() => handleNavClick("contact")}
            className="group relative flex items-center gap-2 bg-brand-dark hover:bg-brand-orange text-white px-6 py-3 rounded-full font-display font-semibold transition-all duration-300 shadow-lg shadow-brand-dark/10 hover:shadow-brand-orange/20 cursor-pointer overflow-hidden text-sm"
          >
            <span className="relative z-10">Lets Talk</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 relative z-10" />
            <div className="absolute inset-0 bg-brand-orange transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden p-2 text-brand-dark hover:text-brand-orange transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white/95 border-b border-brand-dark/10 backdrop-blur-md px-6 py-6 flex flex-col gap-4 shadow-lg lg:hidden animate-fade-in">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left py-2.5 px-4 rounded-xl font-medium transition-all ${
                activeSection === link.id
                  ? "bg-brand-orange/10 text-brand-orange font-semibold"
                  : "text-brand-dark/70 hover:bg-brand-dark/5"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("contact")}
            className="w-full mt-2 flex items-center justify-center gap-2 bg-brand-orange text-white py-3 rounded-xl font-display font-semibold hover:bg-brand-dark transition-all shadow-md shadow-brand-orange/15"
          >
            <span>Lets Talk</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </nav>
  );
}
