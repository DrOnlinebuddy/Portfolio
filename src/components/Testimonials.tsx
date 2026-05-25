import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { testimonialsData } from "../data";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const current = testimonialsData[activeIndex];

  return (
    <section className="bg-brand-dark py-24 md:py-32 text-white relative overflow-hidden">
      
      {/* Decorative Sparkles & Stars scattered */}
      <div className="absolute top-12 left-[12%] text-brand-orange animate-pulse">
        <Sparkles className="w-8 h-8 opacity-40" />
      </div>
      <div className="absolute bottom-16 right-[15%] text-brand-orange animate-pulse delay-500">
        <Sparkles className="w-6 h-6 opacity-30" />
      </div>
      <div className="absolute top-1/2 left-[5%] w-4 h-4 text-brand-orange/20 animate-bounce">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,0 60,35 95,35 65,55 75,90 50,70 25,90 35,55 5,35 40,35" />
        </svg>
      </div>
      <div className="absolute top-1/4 right-[10%] w-6 h-6 text-brand-orange/25 animate-[spin_10s_linear_infinite]">
        <svg viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,0 60,35 95,35 65,55 75,90 50,70 25,90 35,55 5,35 40,35" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Header Block */}
        <div className="mb-14">
          <span className="text-brand-orange font-mono text-xs font-semibold tracking-widest uppercase block mb-3">
            🎯 TRUST & PROOF
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9]">
            Testimonials That <br />
            Speak to <span className="text-brand-orange italic font-light">My Results</span>
          </h2>
          <div className="w-12 h-1 bg-brand-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Big Main Active testimonial card viewport */}
        <div className="min-h-[280px] sm:min-h-[220px] w-full relative mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              <Quote className="w-12 h-12 text-brand-orange/30 mb-6 rotate-180" />
              
              <blockquote className="font-display font-medium text-lg sm:text-2xl leading-relaxed text-slate-100 max-w-3xl mb-8">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Reviewer Meta info */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-orange shadow-lg mb-3">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <h3 className="font-display font-extrabold text-lg text-white">
                  {current.author}
                </h3>
                
                <p className="text-brand-orange font-mono text-xs font-semibold tracking-wider uppercase mt-0.5">
                  {current.role}, {current.company}
                </p>

                {/* Rating Stars block */}
                <div className="flex items-center gap-1 mt-2 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-brand-orange text-brand-orange" />
                  ))}
                  <span className="text-xs font-bold text-brand-orange ml-1">
                    {current.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sliders control buttons */}
        <div className="flex items-center gap-6 mt-6">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/75 hover:text-brand-orange hover:border-brand-orange cursor-pointer hover:bg-white/5 transition-all shadow-md active:scale-95"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          {/* Miniature dot counts */}
          <div className="flex items-center gap-2">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? "w-8 bg-brand-orange" : "bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/75 hover:text-brand-orange hover:border-brand-orange cursor-pointer hover:bg-white/5 transition-all shadow-md active:scale-95"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
