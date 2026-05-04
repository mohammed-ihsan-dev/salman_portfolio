import { motion } from 'framer-motion';
import { FaLinkedin, FaBehance, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Magnetic from './Magnetic';

export default function FloatingSocials() {
  const socials = [
    { icon: <FaWhatsapp size={20} />, url: "https://wa.me/918075716030", label: "WhatsApp" },
    { icon: <FaInstagram size={20} />, url: "https://www.instagram.com/__farze/", label: "Instagram" },
    { icon: <FaLinkedin size={20} />, url: "https://www.linkedin.com/in/salman-faris-7bb45528b/", label: "LinkedIn" },
    { icon: <FaBehance size={22} />, url: "https://www.behance.net/890d92fc", label: "Behance" },
    { icon: <MdEmail size={22} />, url: "mailto:salmanpersonalac@gmail.com", label: "Email" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="fixed left-6 top-1/2 -translate-y-1/2 z-[90] hidden lg:flex flex-col gap-8"
    >
      <div className="w-[1px] h-20 bg-gradient-to-t from-white/20 to-transparent mx-auto" />
      
      {socials.map((social, index) => (
        <Magnetic key={index}>
          <motion.a
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-accent hover:scale-125 transition-all duration-300 block p-2"
            whileHover={{ filter: "drop-shadow(0 0 8px #25D366)" }} // Green glow for WhatsApp
          >
            {social.icon}
          </motion.a>
        </Magnetic>
      ))}

      <div className="w-[1px] h-20 bg-gradient-to-b from-white/20 to-transparent mx-auto" />
    </motion.div>
  );
}
