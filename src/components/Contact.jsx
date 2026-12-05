import { useState } from 'react';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function CopyField({ icon: Icon, label, value }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/8 group hover:border-cyan/25 transition-all duration-200">
      <div className="flex items-center gap-3">
        <Icon size={16} className="text-cyan shrink-0" />
        <div>
          <p className="text-gray-500 text-xs font-mono">{label}</p>
          <p className="text-gray-200 text-sm">{value}</p>
        </div>
      </div>
      <button
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-500 hover:text-cyan hover:bg-cyan/10 transition-all duration-200"
      >
        {copied ? <Check size={14} className="text-cyan" /> : <Copy size={14} />}
      </button>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-6xl mx-auto">
      <SectionHeading
        label="// get in touch"
        title="Contact"
        subtitle="Open to AI engineering roles, collaborations, and interesting conversations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact info */}
        <Reveal>
          <div className="glass rounded-2xl p-6 flex flex-col gap-5 h-full">
            <div>
              <h3 className="text-white font-bold text-lg mb-1">Let's Connect</h3>
              <p className="text-gray-400 text-sm">
                Reach out via email or phone — I typically respond within 24 hours.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <CopyField icon={Mail} label="Email" value="ankitjha0915@gmail.com" />
              <CopyField icon={Phone} label="Phone" value="+91-8766287038" />
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8 w-fit">
              <MapPin size={14} className="text-indigo" />
              <span className="text-gray-300 text-sm">Gurugram, India</span>
            </div>

            <div className="flex gap-3 pt-2 border-t border-white/5 flex-wrap">
              <a
                href="https://github.com/Ank1509"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200"
              >
                <GithubIcon size={15} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/ankit-jha-97707b244/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200"
              >
                <LinkedinIcon size={15} /> LinkedIn
              </a>
              <a
                href="https://leetcode.com/u/Ankit0915/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200"
              >
                <LeetcodeIcon size={15} /> LeetCode
              </a>
            </div>
          </div>
        </Reveal>

        {/* Contact form */}
        <Reveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="glass rounded-2xl p-6 flex flex-col gap-4 h-full"
          >
            <h3 className="text-white font-bold text-lg">Send a Message</h3>

            <div className="flex flex-col gap-1">
              <label className="text-gray-500 text-xs font-mono">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-cyan/40 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-gray-500 text-xs font-mono">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-cyan/40 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1 flex-1">
              <label className="text-gray-500 text-xs font-mono">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="What's on your mind?"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-cyan/40 transition-colors resize-none flex-1"
              />
            </div>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-dark to-indigo text-white font-semibold hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
            >
              {sent ? (
                <>
                  <Check size={16} /> Message Sent!
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
