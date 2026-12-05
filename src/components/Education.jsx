import { GraduationCap, BookOpen, Award, Star } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const coursework = [
  'Data Structures', 'Analysis of Algorithms', 'Operating Systems',
  'Artificial Intelligence', 'Machine Learning', 'Databases', 'Networking',
];

const honors = [
  {
    icon: BookOpen,
    color: 'cyan',
    title: 'Research Publication',
    subtitle: 'Multiple Disease Prediction using Machine Learning',
    desc: 'Developed a comparative ML framework on clinical datasets for early disease detection.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
  },
  {
    icon: Star,
    color: 'indigo',
    title: 'Student of the Year',
    subtitle: 'KIIT University — Final Year',
    desc: 'Awarded for academic excellence, technical leadership, and overall contribution during final year of B.Tech.',
    stack: [],
  },
  {
    icon: Award,
    color: 'cyan',
    title: 'Top Performer of the Month',
    subtitle: 'Tech Mahindra',
    desc: 'Recognized for consistent delivery and high-impact project contributions.',
    stack: [],
  },
];

export default function Education() {
  return (
    <section id="researchawards" className="py-24 px-4 max-w-6xl mx-auto">
      <SectionHeading
        label="// background"
        title="Education, Research & Honors"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Education */}
        <Reveal>
          <div className="glass rounded-2xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-cyan/10 flex items-center justify-center">
                <GraduationCap size={20} className="text-cyan" />
              </div>
              <h3 className="text-white font-bold text-lg">Education</h3>
            </div>

            <div className="border-l-2 border-cyan/30 pl-5">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="text-white font-semibold">
                    B.Tech in Computer Science & Engineering
                  </h4>
                  <p className="text-cyan text-sm mt-0.5">
                    Kalinga Institute of Industrial Technology (KIIT)
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">Bhubaneswar, India</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-mono text-xs text-gray-500 block">Aug 2021 – Jul 2025</span>
                  <span className="font-mono text-sm text-cyan font-semibold mt-1 block">
                    GPA: 8.55
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-gray-500 text-xs font-mono mb-2 uppercase tracking-wider">
                  Key Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {coursework.map((c) => (
                    <span
                      key={c}
                      className="font-mono text-xs px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/8"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Honors */}
        <Reveal delay={0.15}>
          <div className="glass rounded-2xl p-6 h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo/10 flex items-center justify-center">
                <Award size={20} className="text-indigo" />
              </div>
              <h3 className="text-white font-bold text-lg">Publications & Honors</h3>
            </div>

            <div className="flex flex-col gap-5">
              {honors.map((h, i) => {
                const Icon = h.icon;
                return (
                  <div key={i} className="flex gap-3">
                    <div
                      className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center mt-0.5 ${
                        h.color === 'cyan' ? 'bg-cyan/10' : 'bg-indigo/10'
                      }`}
                    >
                      <Icon
                        size={15}
                        className={h.color === 'cyan' ? 'text-cyan' : 'text-indigo'}
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm">{h.title}</h4>
                      <p
                        className={`text-xs font-medium mb-1 ${
                          h.color === 'cyan' ? 'text-cyan' : 'text-indigo'
                        }`}
                      >
                        {h.subtitle}
                      </p>
                      <p className="text-gray-400 text-xs leading-relaxed">{h.desc}</p>
                      {h.stack.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {h.stack.map((s) => (
                            <span
                              key={s}
                              className="font-mono text-xs px-1.5 py-0.5 rounded bg-cyan/5 text-cyan/70 border border-cyan/15"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
