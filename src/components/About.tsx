import React from 'react';
import { motion } from 'framer-motion';
import {
  BoltIcon,
  PaintBrushIcon,
  CpuChipIcon,
  RocketLaunchIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { personalInfo } from '../data/cv';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
    <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">{children}</span>
  </div>
);

export const About: React.FC = () => {
  const cards: { icon: React.ReactNode; title: string; desc: string }[] = [
    {
      icon: <BoltIcon className="w-5 h-5" />,
      title: 'Fast & Scalable',
      desc: 'Building high-performance applications that handle millions of users',
    },
    {
      icon: <PaintBrushIcon className="w-5 h-5" />,
      title: 'Clean Design',
      desc: 'Creating intuitive interfaces with pixel-perfect attention to detail',
    },
    {
      icon: <CpuChipIcon className="w-5 h-5" />,
      title: 'Modern Stack',
      desc: 'Using cutting-edge technologies and best practices',
    },
    {
      icon: <RocketLaunchIcon className="w-5 h-5" />,
      title: 'Ship Fast',
      desc: 'Delivering production-ready code with CI/CD pipelines',
    },
  ];

  return (
    <section id="about" className="relative py-16 sm:py-32 bg-[#050510] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute right-0 top-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <SectionTag>About Me</SectionTag>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Crafting Digital{' '}
            <span className="text-gradient">Experiences</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            A little more about me and what drives my passion for development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Profile */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Avatar area */}
            <div className="relative mb-8">
              <div className="relative w-36 h-36 sm:w-48 sm:h-48 mx-auto lg:mx-0">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 blur-xl opacity-40" />
                <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/20 border border-violet-500/20 flex items-center justify-center overflow-hidden">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${personalInfo.name}&backgroundColor=b6e3f4`}
                    alt={personalInfo.name}
                    className="w-32 h-32 sm:w-40 sm:h-40"
                  />
                </div>
                {/* Status dot */}
                <div className="absolute -bottom-2 -right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0d0d1a] border border-emerald-500/30">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-emerald-400 font-medium">Available</span>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="space-y-2 lg:text-left text-center mb-6">
              <h3 className="text-2xl font-bold text-white">{personalInfo.name}</h3>
              <p className="text-violet-400 font-medium">{personalInfo.role}</p>
              <div className="flex items-center gap-2 text-gray-500 lg:justify-start justify-center">
                <MapPinIcon className="w-4 h-4" />
                <span className="text-sm">{personalInfo.location}</span>
              </div>
            </div>

            {/* Bio */}
            <p className="text-gray-400 leading-relaxed mb-8 lg:text-left text-center">
              {personalInfo.about}
            </p>

            {/* Social Links */}
            <div className="flex gap-3 lg:justify-start justify-center">
              {[
                { icon: <GithubIcon className="w-5 h-5" />, href: personalInfo.github, label: 'GitHub' },
                { icon: <LinkedinIcon className="w-5 h-5" />, href: personalInfo.linkedin, label: 'LinkedIn' },
                { icon: <MailIcon className="w-5 h-5" />, href: `mailto:${personalInfo.email}`, label: 'Email' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-3 glass border border-white/10 rounded-xl text-gray-400 hover:text-violet-400 hover:border-violet-500/30 transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right - Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="p-5 rounded-2xl glass border border-white/5 hover:border-violet-500/20 transition-all group"
              >
                <div className="mb-3 text-violet-400">{card.icon}</div>
                <h4 className="font-semibold text-white text-sm mb-1 group-hover:text-violet-300 transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="col-span-2 p-5 rounded-2xl bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border border-violet-500/20"
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { value: '7+', label: 'Years Exp.' },
                  { value: '50+', label: 'Projects' },
                  { value: '20+', label: 'Clients' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black text-gradient">{s.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
