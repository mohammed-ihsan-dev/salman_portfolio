import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedin, FaBehance, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { HiMenuAlt4, HiX } from "react-icons/hi";
import Magnetic from './Magnetic';

const navItems = [
  { name: 'HOME', id: 'home' },
  { name: 'ABOUT', id: 'about' },
  { name: 'WORK', id: 'work' },
  { name: 'EXPERIENCE', id: 'experience' },
  { name: 'CONTACT', id: 'contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const scrollPosition = window.scrollY + (window.innerHeight / 2.5);

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const sectionTop = element.offsetTop;
          const sectionHeight = element.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socials = [
    { icon: <FaInstagram size={18} />, url: "https://www.instagram.com/__farze/", label: "Instagram" },
    { icon: <FaLinkedin size={18} />, url: "https://www.linkedin.com/in/salman-faris-7bb45528b/", label: "LinkedIn" },
    { icon: <FaBehance size={20} />, url: "https://www.behance.net/890d92fc", label: "Behance" },
    { icon: <MdEmail size={20} />, url: "mailto:salmanpersonalac@gmail.com", label: "Email" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-4 bg-background/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'
          }`}
      >
        <div className="container-custom flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center group relative z-[110]">
            <img
              src="/logo.png"
              alt="SF Logo"
              className="h-12 md:h-16 w-auto object-contain transition-transform duration-500 group-hover:scale-110"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`text-[10px] font-bold tracking-[0.3em] transition-all duration-300 relative group py-2 ${activeSection === item.id ? 'text-accent' : 'text-text-secondary hover:text-white'
                  }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-[1px] bg-accent transition-all duration-500 ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
              </a>
            ))}
          </div>

          {/* Social Icons & Menu Toggle */}
          <div className="flex items-center gap-4 relative z-[110]">
            <div className="hidden sm:flex items-center gap-2 mr-4">
              {socials.map((social, index) => (
                <Magnetic key={index}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-accent transition-colors duration-300 p-2"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                </Magnetic>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-white hover:text-accent transition-colors"
            >
              {isMenuOpen ? <HiX size={30} /> : <HiMenuAlt4 size={30} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[105] bg-background flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-4xl font-display font-black tracking-tighter hover:text-accent transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
            </div>

            <div className="mt-20 flex gap-8">
              {socials.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="text-2xl text-text-secondary hover:text-accent">
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
