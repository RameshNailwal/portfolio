import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

export default function Education() {
  const { ref, isVisible } = useScrollVisible(0.2);

  return (
    <section id="education" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-2 tracking-widest uppercase text-sm">Academic Background</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, i) => (
            <div
              key={i}
              className={`glass rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <GraduationCap size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-purple-400 font-medium mb-2">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1"><MapPin size={13} />{edu.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={13} />{edu.period}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
