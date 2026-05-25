import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, Award, ShieldCheck, CheckCircle, Star } from "lucide-react";

export default function ContactBanner() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMsg("Please enter your email adress first.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    // Success Simulation
    setIsSubmitted(true);
    setEmail("");
    setErrorMsg("");
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="bg-white py-24 md:py-32 relative overflow-hidden text-brand-dark">
      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none transform -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-brand-orange-light rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Main interactive center card container */}
        <div className="bg-brand-orange-light/50 border border-brand-orange/15 rounded-[40px] p-8 md:p-14 text-center shadow-xl shadow-brand-orange/5">
          
          <span className="text-brand-orange font-mono text-xs font-bold tracking-widest uppercase block mb-4">
            🚀 JOIN FORCES
          </span>

          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9] mb-8">
            Have an Awesome Project Idea? <br />
            <span className="text-brand-orange italic font-light">Let's Discuss It</span>
          </h2>

          <div className="max-w-md mx-auto relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-stretch gap-3 bg-white p-2 rounded-2xl md:rounded-full border border-brand-dark/15 shadow-md focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-brand-orange/10 transition-all"
                >
                  <div className="flex items-center gap-2 px-4 py-2 flex-grow">
                    <Mail className="w-5 h-5 text-brand-dark/40" />
                    <input
                      type="email"
                      required
                      placeholder="Enter Email Address"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrorMsg("");
                      }}
                      className="bg-transparent w-full text-brand-dark placeholder-brand-dark/40 focus:outline-none text-sm md:text-base"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 bg-brand-orange hover:bg-brand-dark text-white font-display font-semibold text-sm md:text-base px-8 py-3 rounded-xl md:rounded-full transition-all cursor-pointer shadow-md shadow-brand-orange/15 hover:shadow-brand-dark/10"
                  >
                    <span>Send</span>
                    <Send className="w-4 h-4" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand-orange text-white p-5 rounded-2xl flex items-center justify-center gap-3 shadow-lg"
                >
                  <CheckCircle className="w-6 h-6 shrink-0 text-white" />
                  <div className="text-left">
                    <div className="font-display font-bold text-sm sm:text-base">Inquiry Dispatched Successfully!</div>
                    <div className="text-[11px] text-white/80">Jenny will review and reach back within 1 business day.</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Message display */}
            {errorMsg && (
              <p className="text-red-600 text-xs font-semibold mt-2.5 text-center animate-pulse">
                {errorMsg}
              </p>
            )}
          </div>

          {/* Badges and Social trust indicators below the form */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 pt-10 border-t border-brand-orange/15">
            
            <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-brand-dark/5 shadow-sm">
              <Star className="w-4 h-4 fill-brand-orange text-brand-orange shrink-0" />
              <span className="font-display text-xs font-bold text-brand-dark/80">4.9/5 Average Rating</span>
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-brand-dark/5 shadow-sm">
              <Award className="w-4 h-4 text-brand-orange shrink-0" />
              <span className="font-display text-xs font-bold text-brand-dark/80">25+ Design Awards</span>
            </div>

            <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-xl border border-brand-dark/5 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-brand-orange shrink-0" />
              <span className="font-display text-xs font-bold text-brand-dark/80">Certified UX Leader</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
