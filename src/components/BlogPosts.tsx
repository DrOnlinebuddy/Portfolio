import { motion } from "motion/react";
import { ArrowUpRight, Calendar, User, BookOpen } from "lucide-react";
import { blogPostsData } from "../data";

export default function BlogPosts() {
  return (
    <section id="blog" className="bg-white py-24 md:py-32 text-brand-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-orange font-mono text-xs font-semibold tracking-widest uppercase block mb-3">
              ✴ KNOWLEDGE BASE
            </span>
            <h2 className="font-display font-black text-4xl md:text-5xl lg:text-6xl tracking-tighter leading-[0.9]">
              From my <br />
              <span className="text-brand-orange italic font-light">blog post</span>
            </h2>
          </div>

          <div>
            <a
              href="#blog"
              className="group flex items-center gap-2 bg-brand-orange hover:bg-brand-dark text-white px-6 py-3 rounded-full font-display font-semibold text-sm transition-all duration-300 shadow-md shadow-brand-orange/15"
            >
              <span>See All Articles</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Blog Posts Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPostsData.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group flex flex-col justify-between bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:bg-white hover:shadow-xl hover:border-brand-orange/10 transition-all duration-300"
            >
              <div>
                {/* Post Cover image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category tag bubble */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 dark:bg-brand-dark/95 backdrop-blur-md text-brand-orange font-mono text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-xl border border-brand-orange/10 shadow-sm uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Info and text container */}
                <div className="p-6 md:p-8">
                  
                  {/* Meta items */}
                  <div className="flex items-center gap-4 text-brand-dark/50 text-xs font-mono mb-4">
                    <div className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-extrabold text-xl leading-snug text-brand-dark mb-3 group-hover:text-brand-orange transition-colors">
                    <a href={`#blog-${post.id}`}>
                      {post.title}
                    </a>
                  </h3>

                  {/* Description snippet */}
                  <p className="text-brand-dark/60 text-sm font-sans line-clamp-2 leading-relaxed">
                    {post.description}
                  </p>

                </div>
              </div>

              {/* Bottom Interactive row */}
              <div className="px-6 pb-6 md:px-8 md:pb-8 pt-0 flex items-center justify-between border-t border-brand-dark/5 mt-4">
                <span className="flex items-center gap-1.5 text-xs font-mono text-brand-orange font-bold">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{post.readTime} Read</span>
                </span>

                <span className="flex items-center gap-1 text-xs font-display font-bold text-brand-dark group-hover:text-brand-orange transition-colors">
                  <span>Read Article</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
