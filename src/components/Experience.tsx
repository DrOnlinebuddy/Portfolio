import { motion } from "motion/react";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experienceData } from "../data";

export default function Experience() {
  return (
    <section id="resume" className="bg-white py-24 md:py-32 text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-brand-orange font-mono text-sm tracking-widest uppercase font-semibold block mb-3">
            🎯 MY PATHWAY
          </span>
          <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9]">
            My <span className="text-brand-orange italic font-light">Work Experience</span>
          </h2>
          <div className="w-16 h-1 bg-brand-orange mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Grid Layout Wrapper */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Central Vertical Connective Line (Only display on md screens and up) */}
          <div className="absolute left-[30px] md:left-1/2 top-4 bottom-4 w-0.5 bg-brand-dark/10 transform -translate-x-1/2 z-0">
            {/* Pulsing indicator line accent */}
            <div className="absolute top-0 bottom-0 left-0 right-0 bg-gradient-to-b from-brand-orange via-brand-orange/40 to-transparent w-full" />
          </div>

          <div className="space-y-12 md:space-y-20 relative z-10">
            {experienceData.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className="timeline-item flex flex-col md:flex-row items-stretch relative"
                >
                  {/* LEFT COLUMN: Company Info (On desktop side-by-side) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className={`w-full md:w-1/2 pl-14 md:pl-0 md:pr-12 md:text-right flex flex-col justify-center ${
                      isEven ? "md:order-1" : "md:order-2 md:pl-12 md:pr-0 md:text-left"
                    }`}
                  >
                    <div className="relative pb-2 md:pb-0">
                      <div className="flex items-center gap-2 justify-start md:justify-end mb-2 flex-row-reverse md:flex-row">
                        <span className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-brand-dark group-hover:text-brand-orange transition-colors">
                          {exp.company}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-brand-orange-light flex items-center justify-center text-brand-orange">
                          <MapPin className="w-4 h-4" />
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-brand-orange font-mono text-sm tracking-wide font-semibold justify-start md:justify-end flex-row-reverse md:flex-row">
                        <span>{exp.date}</span>
                        <Calendar className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>

                  {/* TIMELINE GLOWING Orange Node Frame (Center point) */}
                  <div className="absolute left-0 md:left-1/2 top-1.5 md:top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      whileInView={{ scale: [0.8, 1.2, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="w-10 h-10 rounded-full bg-white border-4 border-brand-orange shadow-lg flex items-center justify-center cursor-pointer hover:bg-brand-orange hover:border-white transition-all duration-300"
                    >
                      <Briefcase className="w-4 h-4 text-brand-orange hover:text-white" />
                    </motion.div>
                    
                    {/* Ring expander simulation accent */}
                    <div className="absolute w-12 h-12 bg-brand-orange/20 rounded-full animate-ping pointer-events-none -z-10" />
                  </div>

                  {/* RIGHT COLUMN: Role Details & Descriptions */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7 }}
                    className={`w-full md:w-1/2 pl-14 md:pl-12 flex flex-col justify-center ${
                      isEven ? "md:order-2" : "md:order-1 md:pr-12 md:pl-0 md:text-right"
                    }`}
                  >
                    <div className="bg-brand-orange-light/40 hover:bg-brand-orange-light/80 p-6 md:p-8 rounded-3xl border border-brand-orange/5 shadow-sm hover:shadow-md transition-all duration-300 relative group overflow-hidden">
                      <div className="absolute top-0 left-0 w-2 h-full bg-brand-orange transform scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                      
                      <h3 className="font-display font-extrabold text-lg md:text-xl text-brand-dark mb-2.5 group-hover:text-brand-orange transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-brand-dark/70 text-sm font-sans leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
