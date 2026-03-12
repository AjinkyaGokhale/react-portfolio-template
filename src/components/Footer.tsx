import React from 'react';
import { personalInfo } from '../data/cv';
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-[#050510]">
      <div className="gradient-line mb-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="font-mono text-lg font-bold mb-3">
              <span className="text-violet-400">&lt;</span>
              <span className="text-white">{personalInfo.name}</span>
              <span className="text-violet-400">/&gt;</span>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">
              {personalInfo.tagline}
            </p>
            <div className="flex gap-2">
              {[
                { icon: <GithubIcon className="w-4 h-4" />, href: personalInfo.github },
                { icon: <LinkedinIcon className="w-4 h-4" />, href: personalInfo.linkedin },
                { icon: <MailIcon className="w-4 h-4" />, href: `mailto:${personalInfo.email}` },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/5 text-gray-500 hover:text-violet-400 hover:bg-violet-500/10 transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-widest mb-4">Navigation</h4>
            <ul className="space-y-2">
              {['about', 'experience', 'skills', 'projects', 'education', 'contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link}`}
                    className="text-sm text-gray-600 hover:text-violet-400 transition-colors capitalize"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-widest mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="text-sm text-gray-600 hover:text-violet-400 transition-colors flex items-center gap-2">
                  <MailIcon className="w-3.5 h-3.5" />
                  {personalInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {personalInfo.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-white/5 mb-6" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-700">
          <p>© {currentYear} {personalInfo.name}. All rights reserved.</p>
          <p>Built with React · TypeScript · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};
