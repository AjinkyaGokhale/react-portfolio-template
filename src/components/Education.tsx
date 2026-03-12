import React from 'react';
import { motion } from 'framer-motion';
import { AcademicCapIcon, TrophyIcon } from '@heroicons/react/24/outline';
import { education, certifications } from '../data/cv';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
    <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">{children}</span>
  </div>
);

export const Education: React.FC = () => {
  return (
    <section id="education" className="relative py-16 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#070714]" />
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <SectionTag>Education & Certs</SectionTag>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Academic{' '}
            <span className="text-gradient">Background</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            My educational journey and professional certifications
          </p>
        </motion.div>

        {/* Education */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold text-gray-600 uppercase tracking-widest mb-8 flex items-center gap-3"
          >
            <AcademicCapIcon className="w-4 h-4 text-violet-400" /> Education
            <span className="flex-1 h-px bg-white/5" />
          </motion.h3>

          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-6 sm:p-8 rounded-2xl glass border border-white/5 hover:border-violet-500/15 transition-all mb-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h4 className="text-xl font-bold text-white">{edu.institution}</h4>
                  <p className="text-violet-400 font-medium mt-1">{edu.degree}</p>
                  <p className="text-gray-600 text-sm mt-1">{edu.location}</p>
                </div>
                <span className="px-3 py-1.5 rounded-full text-sm text-gray-400 border border-white/10 bg-white/5 whitespace-nowrap">
                  {edu.period}
                </span>
              </div>

              <p className="text-gray-400 mb-4 leading-relaxed">{edu.description}</p>

              {edu.achievements.length > 0 && (
                <ul className="space-y-2">
                  {edu.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-500 text-sm">
                      <svg className="w-3.5 h-3.5 text-violet-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {achievement}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold text-gray-600 uppercase tracking-widest mb-8 flex items-center gap-3"
          >
            <TrophyIcon className="w-4 h-4 text-violet-400" /> Certifications
            <span className="flex-1 h-px bg-white/5" />
          </motion.h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-4 p-5 rounded-2xl glass border border-white/5 hover:border-violet-500/20 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20 flex items-center justify-center flex-shrink-0">
                  <TrophyIcon className="w-5 h-5 text-amber-400" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-semibold text-white text-sm leading-snug">{cert.name}</h4>
                  <p className="text-gray-500 text-xs mt-1">{cert.issuer}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs">
                    {cert.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
