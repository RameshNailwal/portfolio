import { Mail, Heart, Code2, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personal } from '../data/resumeData';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-white/5 bg-gradient-to-b from-transparent to-purple-950/10">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
              <Code2 size={18} className="text-white" />
            </div>
            <div>
              <p className="font-bold gradient-text">{personal.name}</p>
              <p className="text-gray-500 text-xs">{personal.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a href={personal.github} target="_blank" rel="noopener noreferrer"
              className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
              <FaGithub size={18} className="text-gray-400" />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
              className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
              <FaLinkedin size={18} className="text-gray-400" />
            </a>
            <a href={`mailto:${personal.email}`}
              className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
              <Mail size={18} className="text-gray-400" />
            </a>
          </div>

          <button
            onClick={scrollTop}
            className="p-2.5 glass rounded-xl border border-purple-500/20 hover:bg-purple-600/20 transition-all duration-200 hover:scale-110 hover:border-purple-500/50"
            title="Back to top"
          >
            <ArrowUp size={18} className="text-purple-400" />
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm flex items-center justify-center gap-1.5">
            Built with <Heart size={13} className="text-red-400 fill-red-400" /> by{' '}
            <span className="gradient-text font-medium">{personal.name}</span>
            {' '}· {new Date().getFullYear()}
          </p>
          <p className="text-gray-600 text-xs mt-1">React · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
