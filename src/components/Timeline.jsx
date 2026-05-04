import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    year: "2025 – Present",
    role: "Video Editor & Motion Artist",
    company: "SATA Academy",
    desc: "Produced educational & promotional videos, managed full post-production workflow, and improved viewer engagement.",
  },
  {
    year: "2025",
    role: "Motion Graphics Designer",
    company: "Code 7",
    desc: "Delivered high-quality motion graphics aligned with branding and collaborated with marketing teams.",
  },
  {
    year: "2024 – 2025",
    role: "Video Editor",
    company: "Boby Chemmanur",
    desc: "Created advertisement videos and implemented visual strategies to improve brand visibility.",
  },
  {
    year: "2023 – 2024",
    role: "Content Creator / Editor",
    company: "Shaah Advertising",
    desc: "Edited marketing campaigns and delivered high-quality client content for diverse platforms.",
  },
  {
    year: "2022 – 2023",
    role: "Cinematic Video Editor",
    company: "Jora Weddings",
    desc: "Created cinematic wedding videos with a focus on storytelling and professional color grading.",
  },
  {
    year: "2022 – 2023",
    role: "Video Editor",
    company: "Dezone",
    desc: "Focused on post-production and delivering polished video content for agency clients.",
  },
  {
    year: "2021 – 2022",
    role: "Junior Editor",
    company: "Kyurio Production",
    desc: "Learned the fundamentals of production and assisted in editing various commercial projects.",
  },
];

export default function Timeline() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const totalItems = experiences.length;
    // Responsive width logic
    const getWidth = () => window.innerWidth < 768 ? 90 : 60;
    const itemWidth = getWidth();
    const totalWidth = 100 + (totalItems * itemWidth);
    
    ScrollTrigger.getAll().forEach(t => {
      if (t.trigger === triggerRef.current) t.kill();
    });

    const pin = gsap.fromTo(
      containerRef.current,
      { translateX: 0 },
      {
        translateX: `-${totalWidth - 100}vw`,
        ease: "none",
        scrollTrigger: {
          trigger: triggerRef.current,
          start: "top top",
          end: () => `+=${containerRef.current.offsetWidth}`, 
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      }
    );

    return () => {
      pin.kill();
    };
  }, []);

  return (
    <section id="experience" ref={triggerRef} className="relative bg-background overflow-hidden">
      <div 
        ref={containerRef} 
        className="h-screen flex items-center relative flex-nowrap"
        style={{ width: 'fit-content' }}
      >
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -translate-y-1/2" />
        
        {/* Section Header */}
        <div className="w-screen flex-shrink-0 flex items-center justify-center">
          <motion.h2 
            initial={{ opacity: 0.1 }}
            whileHover={{ opacity: 1, color: "#FFFFFF" }}
            transition={{ duration: 0.5 }}
            className="text-6xl md:text-[15vw] font-display select-none cursor-default uppercase font-black opacity-[0.05] transition-all duration-500 text-center px-4"
          >
            EXPERIENCE
          </motion.h2>
        </div>

        {experiences.map((exp, index) => (
          <div key={index} className="w-[90vw] md:w-[60vw] flex-shrink-0 px-6 md:px-24 flex items-center justify-center relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 bg-accent rounded-full shadow-[0_0_20px_#FF3C00] z-10" />
            
            <div className={`flex flex-col ${index % 2 === 0 ? '-translate-y-24 md:-translate-y-36' : 'translate-y-24 md:translate-y-36'} items-center text-center max-w-lg`}>
              <span className="text-2xl md:text-5xl font-display font-bold text-accent mb-2 md:mb-4 whitespace-nowrap">{exp.year}</span>
              <h3 className="text-xl md:text-3xl font-bold mb-1 md:mb-2 text-white uppercase leading-tight">{exp.company}</h3>
              <p className="text-accent font-medium mb-3 md:mb-6 uppercase tracking-widest text-[10px] md:text-xs">{exp.role}</p>
              <p className="text-text-secondary leading-relaxed text-xs md:text-base font-medium px-4">
                {exp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
