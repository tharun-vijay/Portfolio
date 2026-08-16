'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, CheckCircle2, ArrowRight, Activity, Terminal } from 'lucide-react';

interface NodeData {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  tech: string[];
  metrics: string;
  payload: string;
}

export default function AgentVisualizer() {
  const nodes: NodeData[] = [
    {
      id: 'meta-bot',
      name: 'Meta Messenger & Platform Bots',
      category: 'Ecosystem Entrypoint',
      status: 'Active Connection',
      description: 'Built & deployed interactive conversational bots across Meta platforms (Messenger/IG) with real-time webhooks, event streaming, and custom dialog management.',
      tech: ['Meta Messenger API', 'Webhooks', 'React.js', 'Next.js'],
      metrics: 'Latency < 120ms',
      payload: `{\n  "event": "MESSENGER_USER_PROMPT",\n  "recipient": "Agentzee_AI_Bot",\n  "intent": "ANALYTICS_QUERY",\n  "user_context": { "platform": "Meta", "auth": true }\n}`,
    },
    {
      id: 'mcp-toolchain',
      name: 'MCP Toolchains & Tool Calling',
      category: 'Agent Orchestration',
      status: 'Operational',
      description: 'Integrated Model Context Protocol (MCP) toolchains enabling LLMs to autonomously execute schema-bound tool calls against third-party analytics and search systems.',
      tech: ['MCP Tools', 'Tool Calling', 'Agentic Systems', 'Python'],
      metrics: 'Autonomous Schema Resolution',
      payload: `{\n  "tool": "Google_Analytics_Connector",\n  "action": "FETCH_ORGANIC_TRAFFIC",\n  "mcp_schema_version": "1.0",\n  "parameters": { "date_range": "30d", "metrics": ["sessions", "bounceRate"] }\n}`,
    },
    {
      id: 'rag-engine',
      name: 'RAG Knowledge Pipeline',
      category: 'Context & Retrieval',
      status: 'High Precision',
      description: 'Implemented Retrieval-Augmented Generation (RAG) pipelines converting business context, specs, and documents into contextual vector embeddings for exact grounding.',
      tech: ['RAG Models', 'Vector Search', 'LLM Integration', 'FastAPI'],
      metrics: 'Zero Hallucination Grounding',
      payload: `{\n  "query": "Website Performance Summary",\n  "retrieved_chunks": 4,\n  "similarity_score": 0.94,\n  "grounded_context": "Organic clicks increased 34% post-optimization."\n}`,
    },
    {
      id: 'django-backend',
      name: 'Django & FastAPI SaaS Services',
      category: 'Core Backend',
      status: 'Scalable Microservices',
      description: 'Designed robust RESTful API backend microservices handling business logic, data pipelines, authorization, and multi-tenant SaaS architecture.',
      tech: ['Python', 'Django', 'FastAPI', 'PostgreSQL'],
      metrics: '100% End-to-End Spec Ownership',
      payload: `{\n  "service": "Agentzee_Core_Backend",\n  "database": "PostgreSQL",\n  "api": "RESTful JSON",\n  "status": 200\n}`,
    },
    {
      id: 'docker-cloud',
      name: 'Docker Container & GCP Cloud',
      category: 'Infrastructure & DevOps',
      status: 'Production Deployed',
      description: 'Managed containerized deployments using Docker on Google Cloud Platform (GCP EC2/Cloud Run equivalents) ensuring uptime, security, and automated scaling.',
      tech: ['Docker', 'GCP', 'AWS EC2', 'Postman'],
      metrics: '99.9% Uptime SLA',
      payload: `{\n  "container": "episyche-agent-service:v2.4",\n  "cloud": "GCP (Google Cloud Platform)",\n  "orchestrator": "Docker Swarm/K8s Ready",\n  "health": "HEALTHY"\n}`,
    },
  ];

  const [selectedNode, setSelectedNode] = useState<NodeData>(nodes[1]); // Default to MCP Toolchains

  return (
    <section id="architecture" className="py-24 relative overflow-hidden bg-obsidian border-y border-slate-800/80">
      {/* Glow background */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Architecture & Topology</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Agentic AI & <span className="accent-gradient-text">MCP Platform Design</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Click on any component node below to inspect real architectural specifications, payload schemas, and end-to-end data flows engineered at Episyche Technologies.
          </p>
        </div>

        {/* Interactive Diagram Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Topology Node Selection Column */}
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs font-mono text-slate-400 pb-2 flex items-center justify-between">
              <span>SYSTEM NODES (AGENTZEE ECOSYSTEM)</span>
              <span className="text-indigo-400 flex items-center gap-1">
                <Activity className="w-3 h-3 animate-pulse" /> Live Topology
              </span>
            </div>

            {nodes.map((node, index) => {
              const isSelected = selectedNode.id === node.id;

              return (
                <motion.div
                  key={node.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setSelectedNode(node)}
                  className={`p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-slate-900/90 border-indigo-500/80 shadow-xl shadow-indigo-950/40 glow-border'
                      : 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{node.name}</span>
                        <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60">
                          Node 0{index + 1}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{node.category}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400">
                        {node.metrics}
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform ${
                          isSelected ? 'text-indigo-400 translate-x-1' : 'text-slate-600'
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Detailed Inspector Display Box */}
          <div className="lg:col-span-6 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="glass-panel p-6 rounded-3xl border-slate-800 bg-slate-950/90 shadow-2xl space-y-6"
              >
                {/* Node Header */}
                <div className="flex items-start justify-between border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{selectedNode.name}</h3>
                    <span className="text-xs font-mono text-indigo-300">{selectedNode.category}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 text-xs font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{selectedNode.status}</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Architectural Function</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">{selectedNode.description}</p>
                </div>

                {/* Tech Stack Badges */}
                <div>
                  <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Technologies & Tooling</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-xs font-mono text-cyan-300 bg-slate-900 border border-slate-800 rounded-lg"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Live Payload Viewer */}
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" /> MCP / API Payload Schema
                    </span>
                    <span className="text-slate-500">JSON Format</span>
                  </div>
                  <pre className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 font-mono text-xs text-indigo-200 overflow-x-auto leading-relaxed shadow-inner">
                    <code>{selectedNode.payload}</code>
                  </pre>
                </div>

                {/* Node Performance Summary */}
                <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-500/20 flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>SPECIFICATION METRIC</span>
                  <span className="text-cyan-400 font-semibold">{selectedNode.metrics}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
