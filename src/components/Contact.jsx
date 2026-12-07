import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send, Loader2, CheckCircle2, User, MessageSquare } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

// ── Your Google Form entry IDs ──────────────────────────────────────
// How to find them: Open your Google Form → right-click any field
// → Inspect → look for name="entry.XXXXXXXXX"
const FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfGJ41NnPC1qV3A2l1tU2zqzAiXBKKEZs3E206SIz_lyQWjrg/formResponse';
const ENTRY = {
  name:    'entry.372945524',
  email:   'entry.52572272',
  subject: 'entry.737989930',
  message: 'entry.1275036068',
};
// ───────────────────────────────────────────────────────────────────

function CopyField({ icon: Icon, label, value }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/5 border border-white/8 hover:border-cyan/25 transition-all duration-200 group">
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

function InputField({ label, icon: Icon, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-gray-500 text-xs font-mono">
        <Icon size={11} className="text-cyan/60" />
        {label}
      </label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const body = new FormData();
    body.append(ENTRY.name,    form.name);
    body.append(ENTRY.email,   form.email);
    body.append(ENTRY.subject, form.subject);
    body.append(ENTRY.message, form.message);

    try {
      // Google Forms doesn't support CORS — we use no-cors mode.
      // The request always "fails" from JS perspective but still submits to the sheet.
      await fetch(FORM_ACTION, { method: 'POST', mode: 'no-cors', body });
    } catch {
      // Expected — no-cors throws, but submission succeeds
    }

    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputClass =
    'bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 text-sm placeholder-gray-600 focus:outline-none focus:border-cyan/40 focus:bg-white/8 transition-all duration-200 w-full';

  return (
    <section id="contact" className="py-24 px-4 max-w-6xl mx-auto">
      <SectionHeading
        label="// get in touch"
        title="Contact"
        subtitle="Open to AI engineering roles, collaborations, and interesting conversations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* ── Left: Contact Info ── */}
        <Reveal>
          <div className="glass rounded-2xl p-6 flex flex-col gap-6 h-full">
            <div>
              <h3 className="text-white font-bold text-lg mb-1">Let's Connect</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Have a project in mind or just want to say hi? Fill out the form
                or reach out directly — I respond within 24 hours.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <CopyField icon={Mail}  label="Email" value="ankitjha0915@gmail.com" />
              <CopyField icon={Phone} label="Phone" value="+91-8766287038" />
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/8 w-fit">
              <MapPin size={14} className="text-indigo" />
              <span className="text-gray-300 text-sm">Gurugram, India</span>
            </div>

            {/* Availability badge */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-cyan/5 border border-cyan/15">
              <span className="w-2 h-2 rounded-full bg-cyan animate-pulse shrink-0" />
              <p className="text-cyan text-xs font-mono">
                Open to new opportunities &amp; collaborations
              </p>
            </div>

            <div className="flex gap-3 pt-2 border-t border-white/5 flex-wrap mt-auto">
              <a href="https://github.com/Ank1509" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200">
                <GithubIcon size={15} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/ankit-jha-97707b244/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200">
                <LinkedinIcon size={15} /> LinkedIn
              </a>
              <a href="https://leetcode.com/u/Ankit0915/" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-gray-400 hover:text-cyan hover:border-cyan/30 text-sm transition-all duration-200">
                <LeetcodeIcon size={15} /> LeetCode
              </a>
            </div>
          </div>
        </Reveal>

        {/* ── Right: Custom Form ── */}
        <Reveal delay={0.15}>
          <div className="glass rounded-2xl p-6 flex flex-col gap-5 h-full">

            {/* Success state */}
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center gap-4 h-full py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-cyan/10 border border-cyan/20 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-cyan" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Message Received!</h4>
                  <p className="text-gray-400 text-sm">
                    Thanks for reaching out. I'll get back to you within 24 hours.
                  </p>
                </div>
                <span className="font-mono text-xs text-gray-600">
                  — Ankit Kumar Jha
                </span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 h-full">
                <div>
                  <h3 className="text-white font-bold text-lg">Send a Message</h3>
                  <p className="text-gray-500 text-xs font-mono mt-0.5">
                    // all fields required
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField label="your_name" icon={User}>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Ankit Kumar"
                      className={inputClass}
                    />
                  </InputField>

                  <InputField label="your_email" icon={Mail}>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </InputField>
                </div>

                <InputField label="subject" icon={MessageSquare}>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={set('subject')}
                    placeholder="Project collaboration / Job opportunity / Just saying hi"
                    className={inputClass}
                  />
                </InputField>

                <InputField label="message" icon={MessageSquare}>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    placeholder="Tell me about your project, role, or idea..."
                    className={`${inputClass} resize-none`}
                  />
                </InputField>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="mt-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-dark to-indigo text-white font-semibold text-sm hover:opacity-90 hover:scale-[1.02] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 glow-cyan"
                >
                  {status === 'loading' ? (
                    <><Loader2 size={15} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={15} /> Send Message</>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
