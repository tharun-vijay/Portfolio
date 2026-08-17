'use client';

import { motion } from 'framer-motion';
import { Server, Code, Bot, Database, Cloud, Wrench, Sparkles, CheckCircle2 } from 'lucide-react';

interface DomainGroup {
  title: string;
  category: string;
  icon: any;
  description: string;
  skills: { name: string }[];
}

export default function Competencies() {
  const domainGroups: DomainGroup[] = [
    {
      title: 'Back-End Engineering',
      category: 'Server & Microservices',
      icon: Server,
      description: 'Designing scalable RESTful APIs, async microservices, and multi-tenant SaaS backends.',
      skills: [
        { name: 'Python' },
        { name: 'Django' },
        { name: 'FastAPI' },
        { name: 'Node.js' },
        { name: 'RESTful API Design' },
      ],
    },
    {
      title: 'Front-End Architecture',
      category: 'User Interface',
      icon: Code,
      description: 'Building high-performance, component-driven web interfaces with modern styling frameworks.',
      skills: [
        { name: 'React.js', },
        { name: 'Next.js', },
        { name: 'Tailwind CSS', },
        { name: 'Bootstrap', },
        { name: 'Component-Driven UI', },
      ],
    },
    {
      title: 'AI & LLM Integration',
      category: 'Agentic Platforms',
      icon: Bot,
      description: 'Architecting RAG models, MCP toolchains, autonomous agents, and Meta platform bots.',
      skills: [
        { name: 'RAG Models', },
        { name: 'MCP Tools', },
        { name: 'Tool Calling', },
        { name: 'Agentic AI Systems', },
        { name: 'LLM Integration', },
      ],
    },
    {
      title: 'Architecture & Databases',
      category: 'System Design',
      icon: Database,
      description: 'Schematic data modeling, relational database design, and end-to-end spec translation.',
      skills: [
        { name: 'SaaS Design', },
        { name: 'PostgreSQL', },
        { name: 'RESTful Schemas', },
        { name: 'System Architecture', },
      ],
    },
    {
      title: 'Cloud & Infrastructure',
      category: 'DevOps & Hosting',
      icon: Cloud,
      description: 'Deploying containerized microservices supporting product reliability and high uptime scale.',
      skills: [
        { name: 'Docker', },
        { name: 'GCP (Google Cloud)', },
        { name: 'AWS (EC2)', },
        { name: 'Containerization', },
      ],
    },
    {
      title: 'Engineering Tooling',
      category: 'Workflow & Testing',
      icon: Wrench,
      description: 'Leveraging AI-assisted development tools, API testing suites, and strict version control.',
      skills: [
        { name: 'Cursor', },
        { name: 'Git', },
        { name: 'Postman', },
        { name: 'UX Pilot', },
      ],
    },
  ];

  return (
    <section id="competencies" className="py-24 relative overflow-hidden bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-indigo-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Technical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Engineering <span className="accent-gradient-text">Competencies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Curated capabilities across backend services, AI agent architectures, modern web frameworks, and cloud infrastructure.
          </p>
        </div>

        {/* Domain Cards Grid - Concise & Brief */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domainGroups.map((group, idx) => {
            const IconComp = group.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="glass-panel-interactive p-6 sm:p-7 rounded-3xl border-slate-800/80 bg-slate-950/80 shadow-xl flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded-full border border-cyan-800/60">
                      {group.category}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{group.title}</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{group.description}</p>
                  </div>
                </div>

                {/* Tech Chips */}
                <div className="pt-4 border-t border-slate-900/80 flex flex-wrap gap-2">
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono"
                    >
                      <CheckCircle2 className="w-3 h-3 text-indigo-400 shrink-0" />
                      <span className="text-slate-200 font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
