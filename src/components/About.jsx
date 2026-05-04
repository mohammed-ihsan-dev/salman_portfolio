import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../animations/motionVariants';
import Skills from './Skills';
import salmanPic from '../assets/images/salmanpic.png';

export default function About() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          {/* Text Content */}
          <motion.div
            variants={staggerContainer()}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.p
              variants={fadeIn("up")}
              className="text-accent font-bold tracking-[0.3em] text-sm mb-6"
            >
              ABOUT ME
            </motion.p>
            <motion.h2
              variants={fadeIn("up", 0.2)}
              className="text-5xl md:text-7xl mb-8 leading-[1.1]"
            >
              CRAFTING <br />
              <span className="text-text-secondary">DIGITAL STORIES</span>
            </motion.h2>
            <motion.div
              variants={fadeIn("up", 0.4)}
              className="space-y-6 text-lg text-text-secondary max-w-xl"
            >
              <p>
                With over 4 years of experience in the cinematic world, I specialize in transforming raw footage into compelling narratives that resonate.
              </p>
              <p>
                My approach combines technical precision with artistic flair, ensuring every frame serves a purpose and every cut feels intentional.
              </p>
            </motion.div>

            <motion.div
              variants={fadeIn("up", 0.6)}
              className="grid grid-cols-2 gap-8 mt-12 border-t border-white/10 pt-12"
            >
              <div>
                <h4 className="text-white font-bold text-3xl mb-1">4+</h4>
                <p className="text-xs text-text-secondary tracking-widest uppercase">Years Experience</p>
              </div>
              <div>
                <h4 className="text-white font-bold text-3xl mb-1">50+</h4>
                <p className="text-xs text-text-secondary tracking-widest uppercase">Projects Delivered</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm grayscale hover:grayscale-0 transition-all duration-700 bg-surface">
              <img
                src={salmanPic}
                alt="Salman Faris"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border border-accent/20 -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/5 -z-10" />
          </motion.div>
        </div>

        {/* Integrated Skills Section */}
        <div className="mt-20">
          <Skills />
        </div>
      </div>
    </section>
  );
}
