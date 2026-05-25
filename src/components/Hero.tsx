import { motion } from "motion/react";
import { Star, ArrowUpRight, Award, Quote } from "lucide-react";
import { designerInfo } from "../data";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 md:pt-32 pb-16 flex flex-col justify-center overflow-hidden bg-white"
    >
      {/* Decorative Sparkles & background elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 text-brand-orange animate-pulse">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
        </svg>
      </div>
      <div className="absolute bottom-1/4 right-10 w-6 h-6 text-brand-orange/40 animate-pulse delay-700">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
          <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Grid: Bio Quote Card (Desktop: 3 cols, matches left side structure of reference) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-6 justify-center"
        >
          <div className="bg-brand-orange-light p-6 rounded-3xl border border-brand-orange/10 relative shadow-sm max-w-sm">
            <Quote className="w-8 h-8 text-brand-orange mb-3 rotate-180" />
            <p className="text-sm md:text-base text-brand-dark/80 font-sans leading-relaxed">
              &ldquo;{designerInfo.bio}&rdquo;
            </p>
            <div className="absolute -bottom-3 left-8 w-6 h-6 bg-brand-orange-light border-r border-b border-brand-orange/10 transform rotate-45" />
          </div>

          <div className="flex items-center gap-3 mt-2">
            <div className="flex -space-x-2">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                alt="Avatar"
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                alt="Avatar"
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                alt="Avatar"
                className="w-8 h-8 rounded-full border-2 border-white object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-xs font-semibold text-brand-dark/70">
              Trusted by 50+ global brands
            </span>
          </div>
        </motion.div>

        {/* Center Grid: Img Container & Main Title overlay above center (6 cols) */}
        <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center text-center relative">
          
          {/* Headline over the main central layout */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 relative"
          >
            {/* Hand-drawn style 'Hello!' label */}
            <div className="inline-block relative mb-2">
              <span className="bg-brand-orange-light text-brand-orange text-xs md:text-sm font-bold tracking-wider uppercase px-4 py-1.5 rounded-full border border-brand-orange/15 shadow-sm">
                👋 Hello!
              </span>
            </div>

            <h1 className="font-display font-black text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-brand-dark">
              I'm <span className="text-brand-orange italic font-black font-display select-none">Jenny</span>,
              <br className="hidden md:inline" /> Product Designer
            </h1>
          </motion.div>

          {/* Semicircle photo framing */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center mb-8"
          >
            {/* Blob backplate styling */}
            <div className="absolute inset-0 bg-brand-orange rounded-full transform -rotate-6 scale-95 opacity-90 shadow-2xl shadow-brand-orange/20" />
            
            {/* Concentric rings decoration inside background */}
            <div className="absolute w-[110%] h-[110%] border border-dashed border-brand-orange/30 rounded-full animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[120%] h-[120%] border border-brand-orange/10 rounded-full" />

            {/* Main Portrait Frame - cropped circular */}
            <div className="absolute inset-2 bg-slate-100 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img
                src={designerInfo.heroImage}
                alt="Jenny Product Designer"
                className="w-full h-full object-cover object-center scale-105 hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Left Little Accent elements */}
            <div className="absolute -left-4 bottom-12 w-10 h-10 text-brand-orange/20 animate-bounce">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M50 0 C 60 40, 100 50, 60 60 C 50 100, 40 60, 0 50 C 40 40, 50 0" />
              </svg>
            </div>
            {/* Custom line art pointers */}
            <div className="absolute -left-12 top-10 hidden md:block select-none opacity-60">
              <svg width="60" height="40" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 30 Q 30 10 50 25" stroke="#FF6B35" strokeWidth="2" strokeDasharray="4 4" fill="none" />
                <path d="M50 25 L 42 21 M50 25 L 45 32" stroke="#FF6B35" strokeWidth="2" />
              </svg>
            </div>
          </motion.div>

          {/* CTAs Below Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-row items-center justify-center gap-4 z-20"
          >
            <button
              onClick={() => handleScrollTo("project")}
              className="group flex items-center gap-2 bg-brand-orange hover:bg-brand-dark text-white px-8 py-4 rounded-full font-display font-semibold transition-all duration-300 shadow-xl shadow-brand-orange/25 cursor-pointer"
            >
              <span>Portfolio</span>
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <button
              onClick={() => handleScrollTo("contact")}
              className="px-8 py-4 rounded-full font-display font-semibold text-brand-dark border-2 border-brand-dark/15 hover:border-brand-orange bg-white hover:bg-brand-orange-light hover:text-brand-orange transition-all duration-300 cursor-pointer"
            >
              Hire me
            </button>
          </motion.div>
        </div>

        {/* Right Grid: Experience & Rating Badge (Desktop: 3 cols, float elements) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end justify-center gap-8 text-center lg:text-right"
        >
          {/* Star Review Card */}
          <div className="bg-white p-5 rounded-2xl border border-brand-dark/10 shadow-lg shadow-brand-dark/5 w-full max-w-[220px] transition-transform hover:-translate-y-1 duration-300">
            <div className="flex justify-center lg:justify-end gap-1 mb-2 text-brand-orange">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-brand-orange" />
              ))}
            </div>
            <div className="font-display font-black text-2xl text-brand-dark">
              {designerInfo.rating.toFixed(1)}
            </div>
            <p className="text-xs font-medium text-brand-dark/60 mt-0.5">
              Average Client Rating
            </p>
          </div>

          {/* Experience Years floating badge */}
          <div className="bg-white p-5 rounded-2xl border border-brand-dark/10 shadow-lg shadow-brand-dark/5 w-full max-w-[220px] transition-transform hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange mx-auto lg:ml-auto lg:mr-0 mb-3">
              <Award className="w-6 h-6" />
            </div>
            <div className="font-display font-black text-3xl text-brand-dark">
              {designerInfo.experienceYears} Years
            </div>
            <p className="text-xs font-semibold text-brand-orange uppercase tracking-wider mt-1">
              Experience
            </p>
            <p className="text-[10px] text-brand-dark/50 mt-0.5">
              Delivering Pristine UX
            </p>
          </div>
        </motion.div>
      </div>

      {/* Modern Wave Divider at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-10 bg-brand-dark pointer-events-none rounded-t-[40px] z-10" />
    </section>
  );
}
