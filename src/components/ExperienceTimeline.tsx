'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Award, Layers, Terminal } from 'lucide-react';

export default function ExperienceTimeline() {
  const experiences = [
    {
      role: 'Full-Stack Engineer',
      company: 'Episyche Technologies',
      period: 'June 2024 - Present',
      location: 'Coimbatore, TN',
      type: 'Full-Time',
      highlightBadge: 'Current Impact Role',
      bullets: [
        'Owned requirements end-to-end for Agentzee’s AI chatbot and agent features across Meta platforms, independently defining product behavior, data fields, and functional flow with no dedicated PM, then translating specs into RAG-based agent systems.',
        'Designed and implemented AI agent architectures, MCP tools, and third-party integrations, troubleshooting complex integration and runtime issues across distributed systems.',
        'Built and maintained backend services (Django, MCP tools) and front-end interfaces (React.js, Next.js) to deliver against self-defined specs, ensuring requirements translated accurately into shipped features.',
        'Deployed and managed containerized infrastructure (Docker, GCP) supporting product reliability and scale, informing realistic scope and timeline estimates for future requirements planning.',
      ],
      tech: ['Django', 'FastAPI', 'React.js', 'Next.js', 'RAG Models', 'MCP Tools', 'Docker', 'GCP', 'Meta APIs'],
    },
    {
      role: 'Full-Stack Developer, Intern',
      company: 'Thennai Agri Tech Solutions',
      period: 'Jan 2024 - May 2024',
      location: 'Coimbatore, TN',
      type: 'Internship',
      highlightBadge: 'MERN Web Stack',
      bullets: [
        'Designed and built the company’s main landing page using the MERN stack, delivering high-performance UI and responsive layout.',
        'Collaborated cross-functionally with team members to build a tailored web landing page for a partner organization.',
      ],
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'MERN Stack', 'Tailwind CSS'],
    },
    {
      role: 'Project Trainee',
      company: 'Forge Innovation & Ventures',
      period: 'Oct 2022 - Feb 2023',
      location: 'Coimbatore, TN',
      type: 'Trainee',
      highlightBadge: 'Product Innovation',
      bullets: [
        'Developed MERN-based full-stack applications, collaborating cross-functionally to deliver new features and contributing to ongoing product development.',
        'Engineered responsive interface modules and integrated API endpoints for internal workflow tools.',
      ],
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs', 'Git'],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Career History & Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Professional <span className="accent-gradient-text">Experience</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Hands-on full-stack ownership—building AI agent infrastructure, RAG toolchains, and SaaS microservices from spec to deployment.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-slate-800 ml-4 sm:ml-8 md:ml-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-6 sm:pl-10"
            >
              {/* Glowing Timeline Marker Node */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-950">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />
              </div>

              {/* Card Container */}
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border-slate-800/80 bg-slate-950/80 shadow-xl space-y-6 hover:border-indigo-500/40 transition-colors">
                {/* Card Top Banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h3 className="text-xl font-extrabold text-white">{exp.role}</h3>
                      <span className="px-2.5 py-0.5 text-[11px] font-mono text-cyan-300 bg-cyan-950/80 rounded-md border border-cyan-800/60">
                        {exp.company}
                      </span>
                      {exp.highlightBadge && (
                        <span className="px-2.5 py-0.5 text-[11px] font-mono text-indigo-300 bg-indigo-950/80 rounded-md border border-indigo-800/60">
                          {exp.highlightBadge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-slate-400 mt-1">{exp.company}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                    <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullet Points */}
                <ul className="space-y-3">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                      <ChevronRight className="w-4 h-4 text-indigo-400 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="pt-2 border-t border-slate-900 flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono text-slate-500 mr-2">TECH DELIVERED:</span>
                  {exp.tech.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
