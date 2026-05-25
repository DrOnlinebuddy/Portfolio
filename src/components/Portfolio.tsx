import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, ExternalLink, SlidersHorizontal } from "lucide-react";
import { projectsData } from "../data";
import { ProjectItem } from "../types";

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  // List of unique categories for the filters
  const categories = ["All", "Landing Page", "Product Design", "Animation", "Glassmorphic", "Cards"];

  // Normalize project categories to map onto standard filters
  const filteredProjects = projectsData.filter((project) => {
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Glassmorphic") {
      return project.category === "Glassmorphism";
    }
    return project.category === selectedCategory;
  });

  return (
    <section id="project" className="bg-white py-24 md:py-32 text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-brand-orange font-mono text-sm tracking-widest uppercase font-semibold block mb-3">
              ✦ LATEST WORKS
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9]">
              Lets have a look at <br />
              my <span className="text-brand-orange italic font-light">Portfolio</span>
            </h2>
          </div>
          
          <div>
            <button
              onClick={() => setSelectedCategory("All")}
              className="group flex items-center gap-2 bg-brand-orange hover:bg-brand-dark text-white px-6 py-3 rounded-full font-display font-semibold text-sm transition-all duration-300 shadow-md shadow-brand-orange/15"
            >
              <span>See All Projects</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* Category Filters row - Horizontal scrolling list */}
        <div className="flex items-center gap-2 border-b border-brand-dark/10 pb-4 mb-12 overflow-x-auto no-scrollbar scroll-smooth">
          <div className="flex items-center gap-2 text-brand-orange font-mono text-xs font-semibold mr-4 px-3 py-1 bg-brand-orange-light rounded-lg">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>FILTER:</span>
          </div>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full font-medium text-sm transition-all whitespace-nowrap cursor-pointer ${
                (selectedCategory === cat)
                  ? "bg-brand-orange text-white shadow-md shadow-brand-orange/15"
                  : "bg-slate-50 text-brand-dark/70 hover:bg-slate-100 hover:text-brand-dark"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Projects Grid with animation support */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setActiveProject(project)}
                className="group relative rounded-3xl overflow-hidden shadow-md shadow-brand-dark/5 bg-slate-100 aspect-[4/3] cursor-pointer border border-slate-100 hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
              >
                {/* Project Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Gradient vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/30 to-transparent group-hover:via-brand-dark/40 transition-all duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-white">
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="bg-white/15 backdrop-blur-md px-2.5 py-0.5 rounded-md text-[10px] font-mono tracking-wider font-semibold uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Name overlay */}
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-brand-orange font-mono text-[10px] font-bold tracking-widest uppercase block mb-1">
                        {project.category}
                      </span>
                      <h3 className="font-display font-extrabold text-lg md:text-xl leading-snug">
                        {project.title}
                      </h3>
                    </div>
                    
                    {/* Circle icon */}
                    <div className="w-10 h-10 rounded-full bg-brand-orange text-white flex items-center justify-center transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-md">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-brand-dark/50 text-sm font-medium">
              No matching projects listed under this specialization tab yet. Use See All!
            </p>
          </div>
        )}

      </div>

      {/* Modal Slideover Detail popup panel */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-brand-dark/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white dark:bg-brand-dark rounded-[32px] overflow-hidden max-w-2xl w-full border border-slate-200/10 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-brand-dark border shadow shadow-black/15 cursor-pointer hover:bg-brand-orange hover:text-white transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Mockup */}
              <div className="relative h-64 sm:h-80 bg-slate-100 overflow-hidden">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="text-brand-orange font-mono text-xs font-bold tracking-widest uppercase block mb-1">
                    {activeProject.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl">
                    {activeProject.title}
                  </h3>
                </div>
              </div>

              {/* Body Text */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {activeProject.tags.map((tag, idx) => (
                    <span key={idx} className="bg-brand-orange-light text-brand-orange font-mono text-xs px-3 py-1 rounded-full font-bold">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-4 mt-2">
                  <h4 className="font-display font-semibold text-brand-dark text-sm mb-1.5 block">PROJECT ANALYSIS & IMPACT</h4>
                  <p className="text-brand-dark/70 text-sm sm:text-base font-sans leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-xs font-mono text-brand-dark/50">
                    CLIENT: Global Launch Partner (NDA Protected)
                  </span>
                  
                  <button
                    onClick={() => setActiveProject(null)}
                    className="flex items-center gap-1.5 bg-brand-dark hover:bg-brand-orange text-white px-5 py-2.5 rounded-full font-display font-semibold text-xs transition-colors cursor-pointer shadow shadow-brand-dark/15"
                  >
                    <span>View Live Prototype</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
