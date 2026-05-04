import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../animations/motionVariants';

const skills = [
  { name: "After Effects", icon: <i className="devicon-aftereffects-plain"></i>, color: "text-[#9999FF]" },
  { name: "Premiere Pro", icon: <i className="devicon-premierepro-plain"></i>, color: "text-[#00005C]" },
  { name: "Photoshop", icon: <i className="devicon-photoshop-plain"></i>, color: "text-[#31A8FF]" },
  { name: "Illustrator", icon: <i className="devicon-illustrator-plain"></i>, color: "text-[#FF9A00]" },
];

export default function Skills() {
  return (
    <div className="py-20 relative z-10">
      <motion.div
        variants={staggerContainer()}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="mb-16"
      >
        <motion.p 
          variants={fadeIn("up")}
          className="text-accent font-bold tracking-widest text-xs mb-4"
        >
          TOOLKIT
        </motion.p>
        <h2 className="text-4xl font-display uppercase tracking-tight">TECHNICAL EXPERTISE</h2>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            variants={fadeIn("up", 0.1 * index)}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="glass p-10 flex flex-col items-center group hover:bg-white/5 transition-all duration-500"
          >
            <div className={`text-6xl mb-6 transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-6 ${skill.color}`}>
              {skill.icon}
            </div>
            <h3 className="text-sm font-bold tracking-widest uppercase opacity-60 group-hover:opacity-100 transition-opacity">
              {skill.name}
            </h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
