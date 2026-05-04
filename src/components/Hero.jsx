import { motion } from 'framer-motion';
import { fadeIn, movieEntry } from '../animations/motionVariants';
import Magnetic from './Magnetic';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic Entrance Overlay */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, ease: "easeInOut" }}
        className="fixed inset-0 z-[200] bg-black pointer-events-none"
      />

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-glitchy-urban-video-overlay-4054-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <motion.div
        variants={movieEntry}
        initial="initial"
        animate="animate"
        className="relative z-10 text-center px-4"
      >
        <motion.p
          variants={fadeIn("down", 0.5)}
          className="text-accent tracking-[0.4em] font-bold text-sm mb-6"
        >
          VIDEO EDITOR & MOTION ARTIST
        </motion.p>
        <motion.h1
          variants={fadeIn("up", 0.7)}
          className="text-5xl sm:text-7xl md:text-9xl font-display font-black leading-none mb-8 tracking-tighter"
        >
          SALMAN <br /> FARIS
        </motion.h1>

        <motion.div
          variants={fadeIn("up", 0.9)}
          className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12"
        >
          <Magnetic>
            <a
              href="mailto:salmanpersonalac@gmail.com"
              className="px-10 py-4 bg-accent text-white font-bold text-sm tracking-widest hover:scale-105 hover:shadow-[0_0_30px_#FF3C00] transition-all duration-300"
            >
              HIRE ME
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="https://www.behance.net/890d92fc"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-white/20 text-white font-bold text-sm tracking-widest hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
            >
              VIEW WORK
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] tracking-[0.3em] font-bold opacity-30">SCROLL</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
