import { motion } from 'framer-motion';
import { fadeIn } from '../animations/motionVariants';
import { FaLinkedin, FaBehance, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Magnetic from './Magnetic';

export default function Contact() {
  const socialLinks = [
    {
      icon: <FaWhatsapp />,
      label: "WhatsApp",
      url: "https://wa.me/918075716030",
      desc: "+91 8075716030"
    },
    {
      icon: <MdEmail />,
      label: "Email",
      url: "mailto:salmanpersonalac@gmail.com",
      desc: "Direct Mail"
    },
    {
      icon: <FaInstagram />,
      label: "Instagram",
      url: "https://www.instagram.com/__farze/",
      desc: "@__farze"
    },
    {
      icon: <FaLinkedin />,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/salman-faris-7bb45528b/",
      desc: "Salman Faris"
    },
    {
      icon: <FaBehance />,
      label: "Behance",
      url: "https://www.behance.net/890d92fc",
      desc: "Portfolio"
    }
  ];

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="container-custom relative z-10">
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto text-center"
        >
          <motion.h2
            variants={fadeIn("up")}
            className="text-5xl md:text-8xl mb-8 font-black italic tracking-tighter"
          >
            LET'S <span className="text-text-secondary opacity-50">COLLABORATE</span>
          </motion.h2>

          <motion.p
            variants={fadeIn("up", 0.2)}
            className="text-text-secondary text-lg mb-20 max-w-2xl mx-auto font-medium"
          >
            Ready to bring your vision to life? Whether it's a high-end commercial or a creative showreel, I'm here to help.
          </motion.p>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-24">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={fadeIn("up", 0.1 * index + 0.3)}
                className="glass p-6 flex flex-col items-center group hover:border-accent/50 transition-all duration-500"
              >
                <div className="text-3xl text-accent mb-4 group-hover:scale-125 transition-transform duration-500">
                  {link.icon}
                </div>
                <h3 className="text-[10px] font-bold mb-1 tracking-widest uppercase">{link.label}</h3>
                <p className="text-[9px] text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{link.desc}</p>
              </motion.a>
            ))}
          </div>

          <motion.div
            variants={fadeIn("up", 0.6)}
            className="flex flex-col items-center"
          >
            <Magnetic>
              <a
                href="https://wa.me/918075716030"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-4 text-sm tracking-[0.3em] py-5 px-12"
              >
                MESSAGE ON WHATSAPP <FaWhatsapp size={20} />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee Background Text */}
      <div className="absolute -bottom-10 left-0 w-full overflow-hidden opacity-[0.03] pointer-events-none select-none py-10">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex whitespace-nowrap"
        >
          <h2 className="text-[25vw] font-black tracking-tighter mr-20">SALMAN FARIS</h2>
          <h2 className="text-[25vw] font-black tracking-tighter mr-20">SALMAN FARIS</h2>
          <h2 className="text-[25vw] font-black tracking-tighter mr-20">SALMAN FARIS</h2>
        </motion.div>
      </div>
    </section>
  );
}
