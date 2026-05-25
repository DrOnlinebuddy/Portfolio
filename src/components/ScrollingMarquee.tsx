import { Sparkles } from "lucide-react";

export default function ScrollingMarquee() {
  const skills = [
    "UX Design",
    "App Design",
    "Dashboard Design",
    "Wireframing",
    "User Research",
    "Interaction Prototype",
    "Visual Systems",
    "Product Strategy",
  ];

  // Repeat components to ensure smooth, infinite, break-free overflow wrapping
  const doubleSkills = [...skills, ...skills, ...skills, ...skills];

  return (
    <div className="bg-brand-orange py-5 overflow-hidden select-none border-y border-brand-orange/20 relative z-20">
      <div className="flex whitespace-nowrap overflow-x-hidden">
        <div className="animate-marquee flex items-center gap-12">
          {doubleSkills.map((skill, index) => (
            <div key={index} className="flex items-center gap-12 text-white font-display font-medium text-lg md:text-2xl uppercase tracking-wider">
              <span>{skill}</span>
              <Sparkles className="w-5 h-5 fill-white text-white shrink-0 animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
