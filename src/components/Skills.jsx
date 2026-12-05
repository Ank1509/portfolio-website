import { Code2, Brain, Cpu, Server, Database } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const skillGroups = [
  {
    label: 'Languages',
    icon: Code2,
    color: 'cyan',
    skills: ['Python', 'Java', 'SQL', 'Bash'],
    span: 'md:col-span-1',
  },
  {
    label: 'LLM & GenAI',
    icon: Brain,
    color: 'indigo',
    skills: ['RAG', 'LangChain', 'Hugging Face', 'Prompt Engineering', 'ChromaDB'],
    span: 'md:col-span-2',
  },
  {
    label: 'AI & Machine Learning',
    icon: Cpu,
    color: 'cyan',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Keras', 'Pandas', 'NumPy', 'NLTK', 'spaCy'],
    span: 'md:col-span-2',
  },
  {
    label: 'Backend & Frameworks',
    icon: Server,
    color: 'indigo',
    skills: ['FastAPI', 'Flask', 'Spring Boot', 'Spring Data JPA', 'RESTful APIs'],
    span: 'md:col-span-1',
  },
  {
    label: 'Databases, Cloud & DevOps',
    icon: Database,
    color: 'cyan',
    skills: ['PostgreSQL', 'SQLite', 'AWS', 'GCP', 'Docker', 'Git', 'Maven', 'Linux'],
    span: 'md:col-span-3',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 max-w-6xl mx-auto">
      <SectionHeading
        label="// tech stack"
        title="Technical Skills"
        subtitle="A curated toolkit spanning AI/ML, backend engineering, and cloud infrastructure."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {skillGroups.map((group, i) => {
          const Icon = group.icon;
          return (
            <Reveal key={group.label} delay={i * 0.1} className={group.span}>
              <div className="glass rounded-2xl p-5 h-full hover:border-cyan/20 transition-all duration-300 group">
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      group.color === 'cyan' ? 'bg-cyan/10' : 'bg-indigo/10'
                    }`}
                  >
                    <Icon
                      size={16}
                      className={group.color === 'cyan' ? 'text-cyan' : 'text-indigo'}
                    />
                  </div>
                  <h3 className="text-white font-semibold text-sm">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <span
                      key={s}
                      className={`font-mono text-xs px-2.5 py-1 rounded-lg border transition-all duration-200 hover:scale-105 cursor-default ${
                        group.color === 'cyan'
                          ? 'border-cyan/20 text-cyan/80 bg-cyan/5 hover:bg-cyan/10'
                          : 'border-indigo/20 text-indigo/80 bg-indigo/5 hover:bg-indigo/10'
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
