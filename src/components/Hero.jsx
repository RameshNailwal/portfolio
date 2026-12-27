import { useEffect, useState } from 'react';
import { Download, Mail, MapPin, Phone, ArrowDown } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personal } from '../data/resumeData';

const roles = ['React Native Developer', 'Frontend Developer', 'ReactJS Specialist', 'UI Craftsman', 'Performance Engineer'];

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2,
  left: Math.random() * 100,
  delay: Math.random() * 10,
  duration: Math.random() * 10 + 10,
  color: i % 2 === 0 ? '#a855f7' : '#06b6d4',
}));

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const role = roles[roleIdx];
    let timer;
    if (!deleting && displayed.length < role.length) {
      timer = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === role.length) {
      timer = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated background */}
      <div className="absolute inset-0 bg-linear-to-br from-purple-950/20 via-[#0a0a0f] to-cyan-950/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Floating particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full opacity-60"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            background: p.color,
            animation: `float-particle ${p.duration}s ${p.delay}s linear infinite`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div className="order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/30 mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm text-gray-300">Available for opportunities</span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold mb-4 leading-tight">
            Hi, I'm <br />
            <span className="gradient-text">{personal.name}</span>
          </h1>

          <div className="flex items-center gap-2 text-2xl lg:text-3xl font-semibold text-gray-300 mb-6 h-10">
            <span className="text-purple-400">&lt;</span>
            <span className="text-cyan-400 min-w-70">{displayed}</span>
            <span className="w-0.5 h-7 bg-cyan-400 animate-blink ml-1" />
            <span className="text-purple-400">/&gt;</span>
          </div>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-xl">
            {personal.summary}
          </p>

          <div className="flex flex-wrap gap-4 mb-8">
            <a
              href="/RameshResume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-linear-to-r from-purple-600 to-cyan-600 rounded-xl font-semibold hover:opacity-90 transition-all duration-200 hover:scale-105 glow-purple"
            >
              <Download size={18} />
              Download Resume
            </a>
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 px-6 py-3 glass border border-purple-500/40 rounded-xl font-semibold text-purple-300 hover:bg-purple-600/20 transition-all duration-200 hover:scale-105"
            >
              <Mail size={18} />
              Hire Me
            </a>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
            <span className="flex items-center gap-1"><MapPin size={14} className="text-purple-400" />{personal.location}</span>
            <span className="flex items-center gap-1"><Phone size={14} className="text-cyan-400" />{personal.phone}</span>
          </div>

          <div className="flex items-center gap-4">
            <a href={personal.github} target="_blank" rel="noopener noreferrer"
              className="p-3 glass rounded-xl hover:border-purple-500/50 hover:bg-purple-600/10 transition-all duration-200 hover:scale-110">
              <FaGithub size={20} className="text-gray-300" />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-3 glass rounded-xl hover:border-cyan-500/50 hover:bg-cyan-600/10 transition-all duration-200 hover:scale-110">
              <FaLinkedin size={20} className="text-gray-300" />
            </a>
            <a href={`mailto:${personal.email}`}
              className="p-3 glass rounded-xl hover:border-purple-500/50 hover:bg-purple-600/10 transition-all duration-200 hover:scale-110">
              <Mail size={20} className="text-gray-300" />
            </a>
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-purple-500 to-cyan-500 animate-spin-slow opacity-30 blur-sm" style={{ transform: 'scale(1.15)' }} />
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-purple-500 via-transparent to-cyan-500 animate-spin-slow" style={{ transform: 'scale(1.1)', animationDirection: 'reverse', animationDuration: '8s' }} />

            {/* Avatar */}
            <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-4 border-purple-500/30 animate-pulse-glow">
              <img
                src={personal.avatar}
                alt={personal.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-purple-900/40 to-transparent" />
            </div>

            {/* Floating badges */}
            <div className="absolute -bottom-4 -left-6 glass px-4 py-2 rounded-xl border border-purple-500/30 animate-float">
              <p className="text-xs text-gray-400">Experience</p>
              <p className="text-xl font-bold gradient-text">4+ Years</p>
            </div>
            <div className="absolute -top-4 -right-6 glass px-4 py-2 rounded-xl border border-cyan-500/30 animate-float" style={{ animationDelay: '1s' }}>
              <p className="text-xs text-gray-400">Projects</p>
              <p className="text-xl font-bold gradient-text">5+</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
        <span className="text-xs">Scroll Down</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
}
