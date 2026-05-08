import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

export default function Experience() {
  const { ref, isVisible } = useScrollVisible(0.1);

  return (
    <section id="experience" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-2 tracking-widest uppercase text-sm">My Journey</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-purple-600 to-cyan-500 rounded-full mx-auto" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-linear-to-b from-purple-600 via-cyan-500 to-transparent hidden md:block" />

          <div className="space-y-8">
            {experience.map((exp, i) => (
              <div
                key={i}
                className={`relative md:pl-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-8 w-8 h-8 rounded-full bg-linear-to-br from-purple-600 to-cyan-500 hidden md:flex items-center justify-center border-4 border-[#0a0a0f] z-10">
                  <Briefcase size={12} className="text-white" />
                </div>

                <div className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        {exp.current && (
                          <span className="px-2 py-0.5 rounded-full bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-purple-400 font-semibold">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm text-gray-400">
                      <span className="flex items-center gap-1"><Calendar size={12} />{exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} />{exp.location}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                        <CheckCircle2 size={14} className="text-cyan-400 mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
