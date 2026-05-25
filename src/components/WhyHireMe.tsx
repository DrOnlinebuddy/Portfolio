import { motion } from "motion/react";
import { ArrowRight, Trophy, Zap } from "lucide-react";
import { designerInfo } from "../data";

export default function WhyHireMe() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="about" className="bg-slate-50 py-24 md:py-32 text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT COLUMN: Lifestyle Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Background Blob Card */}
            <div className="absolute top-4 left-4 right-4 bottom-4 bg-brand-orange-light rounded-full transform rotate-6 -z-10 blur-xl opacity-80" />
            
            <div className="relative rounded-[40px] overflow-hidden border-8 border-white shadow-2xl bg-white max-w-md mx-auto aspect-[3/4]">
              <img
                src={designerInfo.whyHireMeImage}
                alt="Jenny Product Designer pointing"
                className="w-full h-full object-cover object-center scale-100 hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              
              {/* Cute Badge layered over photo */}
              <div className="absolute bottom-6 left-6 bg-brand-dark/90 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center text-white">
                  <Zap className="w-5 h-5 fill-white" />
                </div>
                <div>
                  <div className="font-display font-black text-sm">99.8% Success</div>
                  <div className="text-[10px] text-white/60">Product Delivery Rate</div>
                </div>
              </div>
            </div>
            
            {/* Floating Star Decal */}
            <div className="absolute -right-6 top-12 w-12 h-12 text-brand-orange animate-bounce">
              <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
                <path d="M50 0 L 64 36 L 100 36 L 71 58 L 82 100 L 50 78 L 18 100 L 29 58 L 0 36 L 36 36 Z" />
              </svg>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Copy and Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <div>
              <span className="text-brand-orange font-mono text-sm tracking-widest uppercase font-semibold block mb-3 animate-pulse">
                ✦ THE VALUE PROPOSITION
              </span>
              <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9] mb-6">
                Why <span className="text-brand-orange italic font-light">Hire me?</span>
              </h2>
              <p className="text-brand-dark/70 text-base md:text-lg font-sans leading-relaxed">
                I translate complex business goals and product strategies into beautifully cohesive, user-centric screen environments. By managing the visual architecture end-to-end, I ensure digital layouts are modern, clean, and optimized to capture customer interest instantly.
              </p>
            </div>

            {/* Stat Counters Row */}
            <div className="grid grid-cols-2 gap-6 bg-white p-8 rounded-3xl border border-brand-dark/5 shadow-sm">
              <div className="border-r border-brand-dark/10 pr-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <Trophy className="w-5 h-5 text-brand-orange" />
                  <span className="font-mono text-xs font-semibold text-brand-dark/60 tracking-wider uppercase">Finished Portfolio</span>
                </div>
                <div className="font-display font-black text-4xl text-brand-dark">450+</div>
                <p className="text-xs text-brand-dark/50 mt-1">Successful Project Units</p>
              </div>

              <div className="pl-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <Zap className="w-5 h-5 text-brand-orange" />
                  <span className="font-mono text-xs font-semibold text-brand-dark/60 tracking-wider uppercase">Active Support</span>
                </div>
                <div className="font-display font-black text-4xl text-brand-dark">320+</div>
                <p className="text-xs text-brand-dark/50 mt-1">Highly Pleased Clients</p>
              </div>
            </div>

            {/* Outlined Button */}
            <div>
              <button
                onClick={() => handleScrollTo("contact")}
                className="group flex items-center gap-3 border-2 border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white px-8 py-4 rounded-full font-display font-semibold transition-all duration-300 cursor-pointer"
              >
                <span>Hire me</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
