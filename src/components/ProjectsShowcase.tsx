'use client';

import { motion } from 'framer-motion';
import { Layers, CheckCircle2, Building2, Calendar } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  period: string;
  organization: string;
  description: string;
  highlights: string[];
  tech: string[];
}

export default function ProjectsShowcase() {
  const projects: Project[] = [
    {
      id: 'meta-chatbot-platform',
      title: 'Meta Chatbot Integration Platform',
      subtitle: 'MCP Toolchains & Meta Messenger Bots',
      category: 'AI & MCP Toolchains',
      period: '2024 - Present',
      organization: 'Episyche Technologies',
      description: 'Integrated and utilized Model Context Protocol (MCP) toolchains to connect Google Search Console, Google Analytics, and Messenger Meta bots into a unified conversational agent engine.',
      highlights: [
        'Integrated Google Search Console & Analytics APIs via MCP schema handlers.',
        'Engineered autonomous tool calling for automated SEO & traffic diagnostics inside Meta Messenger.',
        'Maintained Django & FastAPI microservices connected to PostgreSQL databases.',
        'Deployed containerized services via Docker on Google Cloud Platform (GCP).',
      ],
      tech: ['MCP Tools', 'Python', 'Django', 'FastAPI', 'Meta Messenger API', 'Google Search Console', 'Google Analytics', 'Docker', 'GCP'],
    },
    {
      id: 'agentzee-ai-framework',
      title: 'Agentzee AI Agent Framework',
      subtitle: 'RAG-Driven Conversational System',
      category: 'Agentic AI Architecture',
      period: '2024 - Present',
      organization: 'Episyche Technologies',
      description: 'Designed and owned end-to-end product requirements and backend/frontend architecture for Agentzee AI chatbot across Meta platforms without a dedicated PM.',
      highlights: [
        'Translated complex spec requirements directly into RAG-based multi-agent systems.',
        'Built modern Next.js / React.js UI interfaces communicating with Django REST backends.',
        'Troubleshot runtime integration challenges across distributed LLM toolchains.',
      ],
      tech: ['RAG Models', 'LLM Integration', 'Next.js', 'React.js', 'Django', 'PostgreSQL', 'Docker'],
    },
    {
      id: 'thennai-agri-tech',
      title: 'Thennai Agri Tech Enterprise Portal',
      subtitle: 'MERN Stack Web Platform',
      category: 'Full-Stack Web App',
      period: 'Jan 2024 - May 2024',
      organization: 'Thennai Agri Tech Solutions',
      description: 'Designed and built company landing page and partner portal using MERN stack, delivering high performance and responsive layout.',
      highlights: [
        'Delivered responsive component architecture with modern UI layout.',
        'Collaborated with teams to ship partner organization landing pages.',
      ],
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MERN Stack', 'Tailwind CSS'],
    },
    {
      id: 'forge-innovation-app',
      title: 'Forge Innovation Incubator Platform',
      subtitle: 'Cross-Functional MERN Ecosystem',
      category: 'Full-Stack Web App',
      period: 'Oct 2022 - Feb 2023',
      organization: 'Forge Innovation & Ventures',
      description: 'Developed MERN-based full-stack applications, collaborating cross-functionally to deliver new features for incubator management.',
      highlights: [
        'Built full-stack modules connecting Node.js API endpoints to React views.',
        'Collaborated with innovation mentors to refine user flows.',
      ],
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'REST APIs'],
    },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>Featured Deliveries</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Key Projects & <span className="accent-gradient-text">Platforms</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Real-world systems engineered across Meta platforms, MCP toolchains, and full-stack enterprise web applications.
          </p>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <motion.div
              key={proj.id}
              whileHover={{ y: -4 }}
              className="glass-panel-interactive p-8 rounded-3xl border-slate-800/80 bg-slate-950/80 shadow-2xl flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 font-semibold">
                    {proj.category}
                  </span>
                  <span className="text-slate-400 flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-slate-500" />
                    {proj.organization}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 mt-1">{proj.subtitle}</p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed font-normal">
                  {proj.description}
                </p>

                {/* Key Highlights list */}
                <ul className="space-y-2 pt-2 border-t border-slate-900">
                  {proj.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Badges */}
              <div className="pt-4 border-t border-slate-900 flex flex-wrap gap-2">
                {proj.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800 rounded-lg"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
