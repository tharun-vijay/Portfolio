'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle } from 'lucide-react';

export default function EducationSection() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-indigo-400">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Education & <span className="accent-gradient-text">Foundations</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Strong theoretical grounding in Computer Science combined with hands-on software engineering execution.
          </p>
        </div>

        {/* Education Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 sm:p-10 rounded-3xl border-slate-800/80 bg-slate-950/80 shadow-2xl space-y-8 hover:border-indigo-500/30 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-2xl bg-indigo-600/20 text-indigo-300 border border-indigo-500/30">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">Dr. Mahalingam College of Engineering & Technology</h3>
                  <p className="text-sm font-semibold text-indigo-300 mt-1">Bachelor&apos;s Degree in Computer Science</p>
                </div>
              </div>

              <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-slate-400">
                <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  Sept 2020 - April 2024
                </span>
                <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  Coimbatore, TN
                </span>
              </div>
            </div>

            {/* GPA Score & Academic Merit Callout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1">
                <div className="text-xs font-mono text-slate-400">CUMULATIVE GPA</div>
                <div className="text-3xl font-extrabold text-white font-mono flex items-baseline gap-1">
                  <span className="accent-gradient-text">8.55</span>
                  <span className="text-sm font-normal text-slate-500">/ 10.0</span>
                </div>
                <div className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                  <Award className="w-3 h-3 inline" /> First Class Distinction
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 md:col-span-2">
                <div className="text-xs font-mono text-slate-400">CORE COURSEWORK & DOMAINS</div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    'Data Structures & Algorithms',
                    'Database Management Systems',
                    'Object-Oriented Programming',
                    'Computer Networks',
                    'Operating Systems',
                    'Software Engineering Architecture',
                  ].map((course, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-950 border border-slate-800 rounded-lg"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
