import { motion } from 'framer-motion';
import { Mail, ArrowRight, MapPin, Download } from 'lucide-react';
import ParticleCanvas from './ParticleCanvas';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons';

const fadeLeft = (delay = 0) => ({
  initial: { opacity: 0, x: -40 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const fadeRight = (delay = 0) => ({
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.7, delay, ease: 'easeOut' },
});

const socials = [
  { icon: GithubIcon, href: 'https://github.com/Ank1509', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ankit-jha-97707b244/', label: 'LinkedIn' },
  { icon: LeetcodeIcon, href: 'https://leetcode.com/u/Ankit0915/', label: 'LeetCode' },
  { icon: Mail, href: 'mailto:ankitjha0915@gmail.com', label: 'Email' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden px-4 pt-20"
    >
      {/* Particle bg */}
      <ParticleCanvas />

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center py-16">

        {/* ── LEFT: Text content ── */}
        <div className="flex flex-col gap-6 order-2 lg:order-1">

          {/* Status badge */}
          <motion.div {...fadeLeft(0.1)}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-cyan/25 text-cyan text-xs font-mono w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              AI Engineer @ PolicyBazaar.com
            </span>
          </motion.div>

          {/* Greeting + Name */}
          <motion.div {...fadeLeft(0.2)}>
            <p className="text-gray-400 text-lg font-medium mb-1 font-mono">
              &gt; Hello, world! I'm
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
              <span className="text-gradient">Ankit</span>
              <br />
              <span className="text-white">Kumar Jha</span>
            </h1>
          </motion.div>

          {/* Role tags */}
          <motion.div {...fadeLeft(0.3)} className="flex flex-wrap gap-2">
            {['AI Engineer', 'Backend Engineer', 'LLM & RAG Systems'].map((tag) => (
              <span
                key={tag}
                className="font-mono text-xs px-3 py-1.5 rounded-lg border border-indigo/30 text-indigo bg-indigo/5"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          {/* Subheadline */}
          <motion.p
            {...fadeLeft(0.4)}
            className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-lg"
          >
            Specializing in{' '}
            <span className="text-cyan font-medium">Large Language Models</span>,{' '}
            <span className="text-cyan font-medium">RAG pipelines</span>, semantic
            vector search, and high-throughput{' '}
            <span className="text-cyan font-medium">Java & Python APIs</span>.
          </motion.p>

          {/* Location */}
          <motion.div {...fadeLeft(0.45)} className="flex items-center gap-1.5 text-gray-500 text-sm">
            <MapPin size={13} className="text-indigo" />
            Gurugram, India
          </motion.div>

          {/* CTA Buttons */}
          <motion.div {...fadeLeft(0.5)} className="flex flex-wrap gap-3">
            <button
              onClick={() =>
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-dark to-indigo text-white font-semibold text-sm hover:opacity-90 hover:scale-105 transition-all duration-200 glow-cyan"
            >
              Explore Projects <ArrowRight size={15} />
            </button>
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/15 text-gray-300 font-semibold text-sm hover:border-cyan/40 hover:text-cyan hover:scale-105 transition-all duration-200"
            >
              <Download size={15} /> Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div {...fadeLeft(0.6)} className="flex items-center gap-4 pt-1">
            <span className="text-gray-600 text-xs font-mono">// find me on</span>
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-xl glass border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan hover:border-cyan/40 hover:scale-110 transition-all duration-200"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Photo ── */}
        <motion.div
          {...fadeRight(0.3)}
          className="flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-cyan/20 via-indigo/15 to-transparent blur-2xl" />

            {/* Spinning dashed border */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-3 rounded-full border border-dashed border-cyan/20"
            />

            {/* Static solid ring */}
            <div className="absolute -inset-1.5 rounded-full border border-gradient" />

            {/* Photo frame */}
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-cyan/30">
              <img
                src="/ankit.png"
                alt="Ankit Kumar Jha"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  // Fallback avatar if image not found
                  e.target.style.display = 'none';
                  e.target.parentElement.classList.add('photo-fallback');
                }}
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/30 via-transparent to-transparent" />
            </div>

            {/* Floating badge — experience */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.4 }}
              className="absolute -bottom-3 -left-6 glass border border-cyan/20 rounded-2xl px-4 py-2.5 text-center"
            >
              <p className="text-cyan font-bold text-lg font-mono leading-none">2+</p>
              <p className="text-gray-400 text-xs mt-0.5">Years Exp.</p>
            </motion.div>

            {/* Floating badge — stack */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.05, duration: 0.4 }}
              className="absolute -top-3 -right-6 glass border border-indigo/20 rounded-2xl px-4 py-2.5 text-center"
            >
              <p className="text-indigo font-bold text-lg font-mono leading-none">AI</p>
              <p className="text-gray-400 text-xs mt-0.5">Engineer</p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-gray-600 text-xs font-mono">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-cyan/40 to-transparent" />
      </motion.div>
    </section>
  );
}
