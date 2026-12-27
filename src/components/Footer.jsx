import { Mail, Phone, MapPin, Code2, ArrowUp, Download } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personal, languages } from '../data/resumeData';

const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const goTo = (id) => document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/5 bg-gradient-to-b from-transparent to-purple-950/20">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <button onClick={scrollTop} className="flex items-center gap-3 group mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Code2 size={18} className="text-white" />
              </div>
              <div className="text-left">
                <p className="font-bold gradient-text leading-tight">{personal.name}</p>
                <p className="text-gray-500 text-xs">{personal.title}</p>
              </div>
            </button>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-5">
              React Native and frontend developer shipping fast, reliable mobile and web interfaces for live AI products.
              Currently open to remote and hybrid roles.
            </p>
            <div className="flex items-center gap-3">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
                <FaGithub size={17} className="text-gray-400" />
              </a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
                <FaLinkedin size={17} className="text-gray-400" />
              </a>
              <a href={`mailto:${personal.email}`} aria-label="Email"
                className="p-2.5 glass rounded-xl hover:bg-white/10 transition-all duration-200 hover:scale-110">
                <Mail size={17} className="text-gray-400" />
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-sm mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => goTo(link)}
                    className="text-gray-400 text-sm hover:text-purple-400 transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch */}
          <div className="md:col-span-4">
            <h4 className="text-white font-semibold text-sm mb-4">Get in touch</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`mailto:${personal.email}`} className="flex items-center gap-2.5 text-gray-400 hover:text-cyan-400 transition-colors">
                  <Mail size={15} className="text-purple-400 shrink-0" />
                  {personal.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personal.phone}`} className="flex items-center gap-2.5 text-gray-400 hover:text-cyan-400 transition-colors">
                  <Phone size={15} className="text-cyan-400 shrink-0" />
                  {personal.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-gray-400">
                <MapPin size={15} className="text-purple-400 shrink-0" />
                {personal.location}
              </li>
            </ul>
            <a
              href="/RameshResume.pdf"
              download
              className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-sm font-medium hover:opacity-90 transition-all duration-200 hover:scale-105"
            >
              <Download size={15} />
              Download Resume
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs order-2 sm:order-1">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 order-1 sm:order-2">
            <span className="text-gray-600 text-xs hidden sm:inline">
              {languages.map((l) => l.name).join(' · ')}
            </span>
            <button
              onClick={scrollTop}
              className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors group"
              title="Back to top"
            >
              Back to top
              <span className="p-1.5 glass rounded-lg border border-purple-500/20 group-hover:border-purple-500/50 group-hover:bg-purple-600/20 transition-all">
                <ArrowUp size={14} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
