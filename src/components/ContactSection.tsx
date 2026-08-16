'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Download, Linkedin, Github, MessageSquare, ArrowUpRight } from 'lucide-react';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Contact information</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let&apos;s Build <span className="accent-gradient-text">Next-Gen Systems</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Available for full-time engineering roles, AI system architecture consulting, and high-impact full-stack product development.
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 bg-slate-950/80 shadow-2xl flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between">
              <div className="p-4 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                <Mail className="w-6 h-6" />
              </div>
              <button
                onClick={() => handleCopy('tharunvijayln.0403@gmail.com', 'email')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">EMAIL ADDRESS</div>
              <a
                href="mailto:tharunvijayln.0403@gmail.com"
                className="text-lg sm:text-xl font-bold text-white hover:text-indigo-300 transition-colors break-all flex items-center gap-2"
              >
                <span>tharunvijayln.0403@gmail.com</span>
                <ArrowUpRight className="w-4 h-4 text-indigo-400 shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Phone / WhatsApp Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 bg-slate-950/80 shadow-2xl flex flex-col justify-between space-y-6"
          >
            <div className="flex items-start justify-between">
              <div className="p-4 rounded-2xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                <Phone className="w-6 h-6" />
              </div>
              <button
                onClick={() => handleCopy('+916384678905', 'phone')}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-slate-300 bg-slate-900 hover:bg-slate-800 rounded-xl border border-slate-800 transition-colors"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">PHONE / WHATSAPP</div>
              <a
                href="tel:+916384678905"
                className="text-lg sm:text-xl font-bold text-white hover:text-cyan-300 transition-colors flex items-center gap-2"
              >
                <span>+91 6384678905</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400 shrink-0" />
              </a>
            </div>
          </motion.div>

          {/* Location Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 bg-slate-950/80 shadow-2xl flex items-center gap-4"
          >
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-300 border border-slate-800">
              <MapPin className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">PRIMARY LOCATION</div>
              <div className="text-base sm:text-lg font-bold text-white">Coimbatore, Tamil Nadu, India</div>
            </div>
          </motion.div>

          {/* Resume Download Action Card */}
          <motion.div
            whileHover={{ y: -4 }}
            className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800 bg-slate-950/80 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4"
          >
            <div>
              <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1">OFFICIAL RESUME</div>
              <div className="text-base font-bold text-white">Download Full Curriculum Vitae</div>
            </div>
            <a
              href="/Tharun_CV.pdf"
              download="Tharun_Vijay_L_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 rounded-xl shadow-lg shadow-indigo-600/30 transition-all shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </motion.div>
        </div>

        {/* Social Links Row */}
        <div className="max-w-5xl mx-auto mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-sm font-semibold text-white border border-slate-800 transition-colors"
          >
            <Linkedin className="w-4 h-4 text-indigo-400" />
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-sm font-semibold text-white border border-slate-800 transition-colors"
          >
            <Github className="w-4 h-4 text-cyan-400" />
            <span>GitHub Repositories</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
          </a>
        </div>
      </div>
    </section>
  );
}
