import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { fadeIn, staggerContainer } from '../animations/motionVariants';
import { IoClose } from "react-icons/io5";

// Local Project Videos
import video1 from '../assets/projects/IMG_0729.mp4';
import video2 from '../assets/projects/IMG_9894.mp4';
import video3 from '../assets/projects/IMG_0543.mp4';
import video4 from '../assets/projects/IMG_0901.mp4';
import video5 from '../assets/projects/IMG_0892.mp4';
import video6 from '../assets/projects/IMG_0996.mp4';

const projects = [
  { id: 1, title: "Cinematic Narrative", category: "Video Editing", video: video1 },
  { id: 2, title: "Urban Motion", category: "Motion Graphics", video: video2 },
  { id: 3, title: "Brand Story", category: "Editing", video: video3 },
  { id: 4, title: "Visual Effects", category: "VFX", video: video4 },
  { id: 5, title: "Digital Campaign", category: "Motion Artist", video: video5 },
  { id: 6, title: "Creative Edit", category: "Post Production", video: video6 },
];

export default function Work() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="py-24 bg-background relative">
      <div className="container-custom">
        <motion.div
          variants={staggerContainer()}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="mb-16"
        >
          <motion.p variants={fadeIn("up")} className="text-accent font-bold tracking-widest text-sm mb-4">
            PORTFOLIO
          </motion.p>
          <motion.h2 variants={fadeIn("up", 0.1)} className="text-4xl md:text-6xl mb-4">
            FEATURED <span className="text-text-secondary">PROJECTS</span>
          </motion.h2>
          <motion.div variants={fadeIn("up", 0.2)} className="w-24 h-1 bg-accent" />
        </motion.div>

        <motion.div 
          variants={staggerContainer(0.2)}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => setSelectedProject(project)} 
            />
          ))}
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
          >
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors p-4"
            >
              <IoClose size={40} />
            </button>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-6xl aspect-video bg-black shadow-2xl overflow-hidden"
            >
              <video
                autoPlay
                controls
                className="w-full h-full"
                src={selectedProject.video}
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                <p className="text-accent font-bold tracking-[0.2em] text-xs mb-2 uppercase">{selectedProject.category}</p>
                <h3 className="text-2xl md:text-4xl font-display">{selectedProject.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({ project, onClick }) {
  return (
    <motion.div 
      variants={fadeIn("up")}
      onClick={onClick}
      className="group relative aspect-[4/5] bg-surface overflow-hidden cursor-none interactive-card"
    >
      {/* 
        Video used as a thumbnail (no autoplay). 
        Preload="metadata" ensures minimal bandwidth usage until the video is actually needed.
      */}
      <video
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      >
        <source src={project.video} type="video/mp4" />
      </video>
      
      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/10 transition-colors duration-500" />
      
      {/* Content */}
      <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-accent text-xs font-bold tracking-widest uppercase mb-3">
          {project.category}
        </p>
        <h3 className="text-2xl font-display group-hover:text-white transition-colors mb-4">
          {project.title}
        </h3>
        <div className="flex items-center gap-2 text-white/50 group-hover:text-white transition-colors text-[10px] tracking-[0.2em] font-bold">
          <div className="w-8 h-[1px] bg-white/20 group-hover:bg-accent transition-colors" />
          VIEW PROJECT
        </div>
      </div>

      {/* Play Icon - Always visible but more prominent on hover */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
        <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md">
          <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
        </div>
      </div>
    </motion.div>
  );
}
