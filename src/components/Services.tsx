import { useState, useRef, UIEvent } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Smartphone, Monitor, Grid } from "lucide-react";
import { servicesData } from "../data";

export default function Services() {
  const [activeDot, setActiveDot] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const scrollPos = target.scrollLeft;
    const cardWidth = target.clientWidth;
    const index = Math.round(scrollPos / cardWidth);
    setActiveDot(index);
  };

  const scrollToCard = (index: number) => {
    setActiveDot(index);
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.clientWidth;
      scrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth",
      });
    }
  };

  const getServiceIcon = (iconStr: string) => {
    switch (iconStr) {
      case "lucide:Smartphone":
        return <Smartphone className="w-6 h-6" />;
      case "lucide:Monitor":
        return <Monitor className="w-6 h-6" />;
      case "lucide:Grid":
        return <Grid className="w-6 h-6" />;
      default:
        return <Smartphone className="w-6 h-6" />;
    }
  };

  return (
    <section
      id="service"
      className="bg-brand-dark py-24 md:py-32 text-white relative overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 animate-fade-in">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <span className="text-brand-orange font-mono text-sm tracking-wider uppercase font-semibold block mb-3">
              ✴ SPECIALIZATIONS
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9]">
              My <span className="text-brand-orange italic font-light">Services</span>
            </h2>
          </div>
          <p className="text-white/60 text-sm md:text-base max-w-md font-sans leading-relaxed">
            I customize modern user experiences, high-fidelity landing pages, and interactive digital interfaces tailored exactly around your customer lifecycle.
          </p>
        </div>

        {/* Carousel / Card List */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-3 md:overflow-x-visible md:pb-0"
        >
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="min-w-full md:min-w-0 snap-start bg-brand-card rounded-3xl p-8 border border-white/5 shadow-xl shadow-brand-dark flex flex-col justify-between group relative overflow-hidden transition-all duration-300"
            >
              {/* Card Hover Border Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-orange/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div>
                {/* Header of Card */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-all duration-300 shadow-md">
                    {getServiceIcon(service.icon)}
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:text-brand-orange group-hover:border-brand-orange/30 group-hover:scale-110 transition-all duration-300">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Info */}
                <h3 className="font-display font-bold text-2xl tracking-tight mb-3 group-hover:text-brand-orange transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm font-sans mb-8 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Float Mockup Screen decoration inside Card */}
              <div className="relative mt-2 h-48 rounded-2xl overflow-hidden bg-brand-dark/40 border border-white/10 group-hover:border-brand-orange/20 transition-all duration-300">
                <img
                  src={service.image}
                  alt={`${service.title} Mockup`}
                  className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel dot indicators (Mobile Only) */}
        <div className="flex md:hidden justify-center items-center gap-3 mt-6">
          {servicesData.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToCard(index)}
              aria-label={`Go to service slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                activeDot === index ? "w-8 bg-brand-orange" : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
