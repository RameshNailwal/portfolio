import { User, Zap, Target, Award } from 'lucide-react';
import { personal, stats } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

const icons = [User, Zap, Target, Award];
const colors = ['from-purple-500 to-purple-700', 'from-cyan-500 to-cyan-700', 'from-pink-500 to-pink-700', 'from-orange-500 to-orange-700'];

export default function About() {
 
  const { ref, isVisible } = useScrollVisible(0.2);

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-2 tracking-widest uppercase text-sm">Get To Know Me</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="glass rounded-2xl p-8 mb-6 border border-purple-500/20 hover:border-purple-500/40 transition-colors">
              <h3 className="text-2xl font-bold mb-4 gradient-text">Who I Am</h3>
              <p className="text-gray-300 leading-relaxed mb-4">{personal.summary}</p>
              <p className="text-gray-400 leading-relaxed">
                Based in {personal.location}, I specialize in crafting high-performance user interfaces that balance
                beautiful design with clean, maintainable code. I'm passionate about performance optimization and
                delivering production-ready solutions that scale.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Email', value: personal.email, short: 'rameshnailwal27@...' },
                { label: 'Location', value: personal.location, short: 'Rohtak, Haryana' },
                { label: 'Phone', value: personal.phone, short: personal.phone },
                { label: 'Status', value: 'Open to Work', short: '🟢 Open to Work' },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-4 border border-white/5 hover:border-purple-500/20 transition-colors">
                  <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-white text-sm font-medium truncate" title={item.value}>{item.short}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, i) => {
              const Icon = icons[i];
              return (
                <div
                  key={stat.label}
                  className={`glass rounded-2xl p-6 border border-white/5 hover:scale-105 transition-all duration-300 hover:border-purple-500/30 group`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors[i]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <p className="text-4xl font-bold gradient-text mb-1">{stat.value}</p>
                  <p className="text-gray-400 text-sm">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
