import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/24/outline';
import { personalInfo } from '../data/cv';
import { MailIcon, PhoneIcon, MapPinIcon, GithubIcon, LinkedinIcon } from './Icons';

const SectionTag = ({ children }: { children: React.ReactNode }) => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/5 mb-4">
    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
    <span className="text-xs font-medium text-violet-400 uppercase tracking-widest">{children}</span>
  </div>
);

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactLinks = [
    { icon: <MailIcon className="w-5 h-5" />, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: <PhoneIcon className="w-5 h-5" />, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: <MapPinIcon className="w-5 h-5" />, label: 'Location', value: personalInfo.location, href: null },
  ];

  return (
    <section id="contact" className="relative py-16 sm:py-32 overflow-hidden bg-[#050510]">
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute left-1/2 bottom-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-3xl -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <SectionTag>Contact</SectionTag>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">
            Let's{' '}
            <span className="text-gradient">Connect</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Have a project in mind or want to chat? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-violet-600/10 to-indigo-600/10 border border-violet-500/10">
              <h3 className="text-2xl font-bold text-white mb-3">Get In Touch</h3>
              <p className="text-gray-400 leading-relaxed mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities. Feel free to reach out through any channel below.
              </p>

              <div className="rounded-xl border border-white/5 overflow-hidden">
                {contactLinks.map((item, index) => {
                  const content = (
                    <div className="flex items-center gap-4 p-4 hover:bg-violet-500/10 transition-all group">
                      <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400 group-hover:bg-violet-500/30 transition-colors flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-0.5">{item.label}</p>
                        <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">{item.value}</p>
                      </div>
                    </div>
                  );

                  return (
                    <React.Fragment key={item.label}>
                      {index > 0 && <div className="h-px bg-white/5 mx-4" />}
                      {item.href ? <a href={item.href}>{content}</a> : <div>{content}</div>}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>

            {/* Social links */}
            <div className="p-4 sm:p-6 rounded-2xl glass border border-white/5">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">Find Me Online</h4>
              <div className="flex gap-3">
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
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="p-5 sm:p-8 rounded-2xl glass border border-white/5">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-16 text-center"
                >
                  <CheckCircleIcon className="w-14 h-14 text-emerald-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-500 mb-6">Thanks for reaching out. I'll get back to you soon.</p>
                  <button
                    onClick={() => setSent(false)}
                    className="px-6 py-2.5 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-400 text-sm hover:bg-violet-600/30 transition-colors"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {['name', 'email'].map((field) => (
                      <div key={field}>
                        <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">
                          {field === 'name' ? 'Your Name' : 'Email Address'}
                        </label>
                        <input
                          type={field === 'email' ? 'email' : 'text'}
                          required
                          placeholder={field === 'name' ? 'John Doe' : 'john@example.com'}
                          value={formData[field as 'name' | 'email']}
                          onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:bg-violet-500/5 transition-all"
                        />
                      </div>
                    ))}
                    <div>
                      <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Message</label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell me about your project..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-violet-500/50 focus:bg-violet-500/5 transition-all resize-none"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(139,92,246,0.3)' }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-semibold transition-colors flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Sending...
                        </>
                      ) : 'Send Message'}
                    </motion.button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
