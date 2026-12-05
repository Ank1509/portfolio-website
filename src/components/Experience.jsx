import { Briefcase, MapPin, Calendar } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const experiences = [
  {
    role: 'AI Engineer',
    company: 'Policy Bazaar.com',
    period: 'May 2026 – Present',
    location: 'Gurugram, India',
    tag: 'Current',
    color: 'cyan',
    bullets: [
      'Engineered production AI applications utilizing Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and prompt engineering for intelligent question answering.',
      'Integrated vector databases and embedding models to power semantic search and context-aware AI responses via RESTful APIs.',
      'Built scalable AI pipelines for document ingestion, embedding generation, and model inference, improving response accuracy and system throughput.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Tech Mahindra',
    period: 'May 2025 – April 2026',
    location: 'Gurugram, India',
    tag: 'Previous',
    color: 'indigo',
    bullets: [
      'Developed and scaled enterprise microservices using Java, Spring Boot, and Spring Data JPA.',
      'Built and integrated secure REST APIs across frontend clients and third-party services.',
      'Optimized complex SQL queries and backend workflows, significantly reducing API latency and improving system efficiency.',
      'Streamlined CI/CD deployment pipelines and version control workflows using Git and Maven.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4 max-w-5xl mx-auto">
      <SectionHeading
        label="// work history"
        title="Work Experience"
        subtitle="Building production systems at scale across AI and backend engineering."
      />

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan/40 via-indigo/30 to-transparent" />

        <div className="flex flex-col gap-10">
          {experiences.map((exp, i) => (
            <Reveal key={i} delay={i * 0.15}>
              <div className="relative pl-12 sm:pl-20">
                {/* Timeline dot */}
                <div
                  className={`absolute left-2 sm:left-6 top-5 w-4 h-4 rounded-full border-2 ${
                    exp.color === 'cyan'
                      ? 'border-cyan bg-cyan/20'
                      : 'border-indigo bg-indigo/20'
                  } flex items-center justify-center`}
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${
                      exp.color === 'cyan' ? 'bg-cyan' : 'bg-indigo'
                    } ${exp.tag === 'Current' ? 'animate-pulse' : ''}`}
                  />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-6 hover:border-cyan/25 transition-all duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Briefcase size={15} className="text-cyan" />
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                        {exp.tag === 'Current' && (
                          <span className="px-2 py-0.5 rounded-full bg-cyan/10 border border-cyan/30 text-cyan text-xs font-mono">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-cyan font-semibold text-sm">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-gray-500 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar size={11} /> {exp.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={11} /> {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-gray-400 text-sm leading-relaxed">
                        <span className="text-cyan mt-1.5 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
