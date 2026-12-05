import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Brain, Server } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const projects = [
  {
    title: 'Enterprise Knowledge Assistant',
    tag: 'GenAI & LLMs',
    icon: Brain,
    description:
      'Intelligent document-based Q&A assistant powered by Retrieval-Augmented Generation (RAG), featuring automated document ingestion pipelines, semantic search over vector embeddings, and low-latency FastAPI endpoints.',
    stack: ['Python', 'LangChain', 'Hugging Face', 'FastAPI', 'ChromaDB', 'PostgreSQL', 'Docker'],
    accent: 'cyan',
  },
  {
    title: 'Insurance Claims Intelligence Platform',
    tag: 'GenAI & LLMs',
    icon: Brain,
    description:
      'AI-powered document processing engine that extracts and validates structured data from insurance claims using NLP and LLMs, backed by automated workflows and scalable cloud APIs.',
    stack: ['Python', 'FastAPI', 'Hugging Face', 'AWS', 'PostgreSQL', 'Docker'],
    accent: 'indigo',
  },
  {
    title: 'Employee Management Microservices Platform',
    tag: 'Backend',
    icon: Server,
    description:
      'Distributed, containerized employee management backend featuring secure REST APIs, optimized relational database operations with Spring Data JPA, and automated build pipelines.',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Docker', 'Maven'],
    accent: 'cyan',
  },
];

const filters = ['All', 'GenAI & LLMs', 'Backend'];

export default function Projects() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? projects : projects.filter((p) => p.tag === active);

  return (
    <section id="projects" className="py-24 px-4 max-w-7xl mx-auto">
      <SectionHeading
        label="// featured work"
        title="Featured Projects"
        subtitle="Production-grade systems spanning GenAI, LLMs, and scalable backend engineering."
      />

      {/* Filter tabs */}
      <Reveal>
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium font-mono transition-all duration-200 ${
                active === f
                  ? 'bg-gradient-to-r from-cyan-dark to-indigo text-white shadow-lg'
                  : 'glass text-gray-400 hover:text-cyan border border-white/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
                className={`glass rounded-2xl p-6 flex flex-col gap-4 group cursor-default
                  hover:${p.accent === 'cyan' ? 'glow-cyan' : 'glow-indigo'}
                  hover:border-${p.accent === 'cyan' ? 'cyan' : 'indigo'}/30
                  transition-all duration-300`}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      p.accent === 'cyan' ? 'bg-cyan/10' : 'bg-indigo/10'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={p.accent === 'cyan' ? 'text-cyan' : 'text-indigo'}
                    />
                  </div>
                  <span
                    className={`text-xs font-mono px-2.5 py-1 rounded-full border ${
                      p.accent === 'cyan'
                        ? 'border-cyan/25 text-cyan bg-cyan/5'
                        : 'border-indigo/25 text-indigo bg-indigo/5'
                    }`}
                  >
                    {p.tag}
                  </span>
                </div>

                <h3 className="text-white font-bold text-lg leading-snug group-hover:text-gradient transition-all duration-300">
                  {p.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed flex-1">{p.description}</p>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/8"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
