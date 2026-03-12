import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/cv';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Track active section
      const sections = navItems.map((item) => item.href.slice(1));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#050510]/90 backdrop-blur-xl border-b border-violet-500/10 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-1.5 group"
              whileHover={{ scale: 1.05 }}
            >
              <span className="font-mono text-lg font-bold">
                <span className="text-violet-400">&lt;</span>
                <span className="text-white">{personalInfo.name}</span>
                <span className="text-violet-400">/&gt;</span>
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  className={`relative px-3 py-1.5 text-sm font-medium transition-colors rounded-lg group ${
                    activeSection === item.href.slice(1)
                      ? 'text-violet-300'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {activeSection === item.href.slice(1) && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute inset-0 bg-violet-500/10 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              ))}
            </div>

            {/* Social Links + Menu Toggle */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1">
                {[
                  { icon: <GithubIcon className="w-4 h-4" />, href: personalInfo.github, label: 'GitHub' },
                  { icon: <LinkedinIcon className="w-4 h-4" />, href: personalInfo.linkedin, label: 'LinkedIn' },
                  { icon: <MailIcon className="w-4 h-4" />, href: `mailto:${personalInfo.email}`, label: 'Email' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -1 }}
                    className="p-2 text-gray-400 hover:text-violet-400 transition-colors rounded-lg hover:bg-violet-500/10"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
              >
                <div className="w-5 flex flex-col gap-1.5">
                  <motion.span
                    animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    className="block h-0.5 bg-current origin-center"
                  />
                  <motion.span
                    animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                    className="block h-0.5 bg-current"
                  />
                  <motion.span
                    animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                    className="block h-0.5 bg-current origin-center"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#050510]/95 backdrop-blur-xl border-b border-violet-500/10 md:hidden"
          >
            <div className="px-4 py-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollTo(item.href)}
                  className="w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-violet-500/10 rounded-lg transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="flex gap-3 pt-4 px-4">
                <a href={personalInfo.github} className="text-gray-400 hover:text-violet-400 transition-colors">
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a href={personalInfo.linkedin} className="text-gray-400 hover:text-violet-400 transition-colors">
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="text-gray-400 hover:text-violet-400 transition-colors">
                  <MailIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
