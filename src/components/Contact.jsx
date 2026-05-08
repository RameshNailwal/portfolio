import { useState } from 'react';
import { Mail, Phone, MapPin, Send, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { personal } from '../data/resumeData';
import { useScrollVisible } from '../hooks/useScrollVisible';

export default function Contact() {
  const { ref, isVisible } = useScrollVisible(0.2);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:${personal.email}?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-6 max-w-7xl mx-auto">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-16">
          <p className="text-cyan-400 font-medium mb-2 tracking-widest uppercase text-sm">Let's Talk</p>
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-linear-to-r from-purple-600 to-cyan-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-400 max-w-xl mx-auto">Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div>
            <div className="glass rounded-2xl p-8 border border-white/5 mb-6">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Contact Information</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: personal.email, href: `mailto:${personal.email}` },
                  { icon: Phone, label: 'Phone', value: personal.phone, href: `tel:${personal.phone}` },
                  { icon: MapPin, label: 'Location', value: personal.location, href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-600/30 to-cyan-600/30 border border-purple-500/20 flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs uppercase tracking-wider">{label}</p>
                      {href ? (
                        <a href={href} className="text-white text-sm font-medium hover:text-purple-400 transition-colors">{value}</a>
                      ) : (
                        <p className="text-white text-sm font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/5">
              <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Find Me Online</h4>
              <div className="flex gap-4">
                <a href={personal.github} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 glass rounded-xl border border-white/5 hover:border-purple-500/30 hover:bg-purple-600/10 transition-all duration-200 flex-1 justify-center">
                  <FaGithub size={18} className="text-gray-300" />
                  <span className="text-sm text-gray-300">GitHub</span>
                  <ExternalLink size={12} className="text-gray-500" />
                </a>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-3 glass rounded-xl border border-white/5 hover:border-cyan-500/30 hover:bg-cyan-600/10 transition-all duration-200 flex-1 justify-center">
                  <FaLinkedin size={18} className="text-gray-300" />
                  <span className="text-sm text-gray-300">LinkedIn</span>
                  <ExternalLink size={12} className="text-gray-500" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 border border-white/5">
            <h3 className="text-2xl font-bold mb-6 gradient-text">Send a Message</h3>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Subject</label>
              <input
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="What's this about?"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors"
              />
            </div>
            <div className="mb-6">
              <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-[1.01] ${
                sent
                  ? 'bg-green-600 text-white'
                  : 'bg-linear-to-r from-purple-600 to-cyan-600 text-white hover:opacity-90'
              }`}
            >
              {sent ? '✓ Message Sent!' : (<><Send size={18} /> Send Message</>)}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
