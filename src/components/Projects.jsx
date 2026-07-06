import { ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { projects } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

const gradients = [
  'from-purple-600/20 to-cyan-600/20',
  'from-cyan-600/20 to-pink-600/20',
  'from-pink-600/20 to-orange-600/20',
  'from-emerald-600/20 to-cyan-600/20',
  'from-indigo-600/20 to-purple-600/20',
];
const borderColors = [
  'border-purple-500/30',
  'border-cyan-500/30',
  'border-pink-500/30',
  'border-emerald-500/30',
  'border-indigo-500/30',
];

export default function Projects() {
  const { ref, isVisible } = useScrollVisible(0.1);

  return (
    <section id="projects" ref={ref} className="py-24 bg-linear-to-b from-transparent to-cyan-950/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <p className="text-cyan-400 font-medium mb-2 tracking-widest uppercase text-sm">What I've Built</p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Key <span className="gradient-text">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-linear-to-r from-purple-600 to-cyan-500 rounded-full mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((proj, i) => (
              <div
                key={i}
                className={`glass rounded-2xl p-6 border ${borderColors[i % borderColors.length]} hover:scale-[1.02] transition-all duration-300 group relative overflow-hidden`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-linear-to-br ${gradients[i % gradients.length]} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                          <Code2 size={18} className="text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white">{proj.title}</h3>
                      </div>
                      <span className="ml-13 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400">
                        {proj.type}
                      </span>
                    </div>
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 glass rounded-lg hover:bg-purple-600/20 hover:border-purple-500/50 transition-all duration-200 hover:scale-110"
                    >
                      <ExternalLink size={16} className="text-gray-400 hover:text-purple-400" />
                    </a>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {proj.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-gray-400 text-sm">
                        <CheckCircle2 size={13} className="text-cyan-400 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {proj.tech.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-lg bg-purple-600/15 border border-purple-500/20 text-purple-300 text-xs font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
