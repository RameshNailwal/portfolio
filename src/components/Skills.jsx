import { skills } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

const techIcons = {
  ReactJS: '⚛️', JavaScript: '🟨', 'JavaScript ES6+': '🟨', HTML5: '🟧', CSS3: '🔵',
  'Tailwind CSS': '🎨', Bootstrap: '🅱️', 'REST APIs': '🔗', 'RESTful APIs': '🔗', 'REST API': '🔗',
  Git: '📦', GitHub: '🐙', Zustand: '🐻', 'React Query': '🔄', 'React Native': '📱',
  Axios: '📡', 'Fetch API': '📥', 'Async/Await': '⏳', 'Async Fetching': '⚡', JSON: '🧾',
  PWAs: '📲', PWA: '📲', 'Responsive Design': '📐', 'Cross-Browser Compatibility': '🌐',
  Figma: '🎯', 'VS Code': '💻', Postman: '📮', 'Chrome DevTools': '🛠️', Vercel: '▲', npm: '📦',
  'Code Splitting': '✂️', 'Lazy Loading': '🦥', 'Component Reusability': '🧩',
  'Agile/Scrum': '🏃', 'Code Reviews': '👀', 'Performance Optimization': '🚀', Debugging: '🔍',
};

export default function Skills() {
  const { ref, isVisible } = useScrollVisible(0.2);

  return (
    <section id="skills" ref={ref} className="py-24 bg-gradient-to-b from-transparent to-purple-950/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <p className="text-cyan-400 font-medium mb-2 tracking-widest uppercase text-sm">What I Work With</p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Technical <span className="gradient-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mx-auto" />
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {skills.map((skill, i) => (
              <div
                key={skill.category}
                className="glass rounded-2xl p-6 border border-white/5 hover:border-purple-500/30 transition-all duration-300 group"
                style={{ transitionDelay: isVisible ? `${i * 100}ms` : '0ms' }}
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-white">{skill.category}</h3>
                  <span className="text-sm font-bold gradient-text">{skill.level}%</span>
                </div>

                <div className="h-1 bg-white/5 rounded-full mb-4 overflow-hidden">
                  {isVisible && (
                    <div
                      className="skill-bar"
                      style={{ width: `${skill.level}%`, animationDelay: `${i * 150}ms` }}
                    />
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-sm text-gray-300 hover:bg-purple-600/20 hover:border-purple-500/30 hover:text-white transition-all duration-200 cursor-default"
                    >
                      <span>{techIcons[item] || '•'}</span>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tech cloud */}
          <div className="mt-12 glass rounded-2xl p-8 border border-white/5">
            <p className="text-center text-gray-400 text-sm mb-6 uppercase tracking-wider">All Technologies</p>
            <div className="flex flex-wrap justify-center gap-3">
              {['React Native', 'ReactJS', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Zustand', 'React Query', 'Axios', 'Fetch API', 'REST APIs', 'Git', 'GitHub', 'Figma', 'Postman', 'PWAs', 'Vercel', 'npm', 'Responsive Design', 'Cross-Browser Compatibility'].map((tech, i) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-110 cursor-default"
                  style={{
                    background: `hsl(${(i * 37) % 360}, 70%, 15%)`,
                    border: `1px solid hsl(${(i * 37) % 360}, 70%, 30%)`,
                    color: `hsl(${(i * 37) % 360}, 70%, 70%)`,
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
