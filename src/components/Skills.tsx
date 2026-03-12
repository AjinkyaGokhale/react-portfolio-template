import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PaintBrushIcon,
  ServerIcon,
  CloudIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import { skills } from '../data/cv';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
    <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">{children}</span>
  </div>
);

const skillCategories = [
  { key: 'frontend', label: 'Frontend', icon: <PaintBrushIcon className="w-4 h-4" />, color: 'from-violet-500 to-purple-500' },
  { key: 'backend', label: 'Backend', icon: <ServerIcon className="w-4 h-4" />, color: 'from-indigo-500 to-blue-500' },
  { key: 'devops', label: 'DevOps', icon: <CloudIcon className="w-4 h-4" />, color: 'from-pink-500 to-rose-500' },
  { key: 'tools', label: 'Tools', icon: <WrenchScrewdriverIcon className="w-4 h-4" />, color: 'from-amber-500 to-orange-500' },
];

const skillLevels: Record<string, number> = {
  React: 95, TypeScript: 90, 'Next.js': 85, 'Tailwind CSS': 95, 'Vue.js': 75,
  HTML5: 95, CSS3: 90, JavaScript: 95,
  'Node.js': 90, Python: 80, Express: 85, Django: 75, 'REST APIs': 90,
  GraphQL: 70, PostgreSQL: 85, MongoDB: 80,
  Docker: 85, AWS: 80, 'CI/CD': 85, Git: 95, Linux: 80, Terraform: 70, Kubernetes: 75,
  Figma: 70, Jira: 85, Postman: 90, Webpack: 75, Vite: 85, ESLint: 85, Prettier: 90,
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative py-16 sm:py-32 overflow-hidden bg-[#050510]">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <SectionTag>Skills</SectionTag>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Technical{' '}
            <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Technologies and tools I use to build exceptional products
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {skillCategories.map((cat, i) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(i)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === i
                  ? 'text-white'
                  : 'text-gray-500 hover:text-gray-300 glass border border-white/5'
              }`}
            >
              {activeCategory === i && (
                <motion.div
                  layoutId="activeSkillCat"
                  className={`absolute inset-0 rounded-full bg-gradient-to-r ${cat.color} opacity-80`}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span>{cat.icon}</span>
                {cat.label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        >
          {skills[skillCategories[activeCategory].key as keyof typeof skills].map((skill, i) => {
            const level = skillLevels[skill] || 80;
            const cat = skillCategories[activeCategory];

            return (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -4 }}
                className="group p-5 rounded-2xl glass border border-white/5 hover:border-violet-500/20 transition-all"
              >
                <div className="mb-3 text-violet-400">{cat.icon}</div>
                <p className="text-sm font-semibold text-white mb-3 group-hover:text-violet-300 transition-colors">
                  {skill}
                </p>
                {/* Progress bar */}
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.04 + 0.2 }}
                    className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1.5 text-right">{level}%</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 p-5 sm:p-8 rounded-2xl bg-gradient-to-r from-violet-600/10 via-indigo-600/10 to-violet-600/10 border border-violet-500/10"
        >
          <div className="grid grid-cols-3 gap-4 sm:gap-8 text-center">
            {[
              { value: `${Object.values(skills).flat().length}+`, label: 'Technologies' },
              { value: '7+', label: 'Years Coding' },
              { value: '50+', label: 'Projects Shipped' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-black text-gradient mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
