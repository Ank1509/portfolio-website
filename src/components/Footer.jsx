import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetcodeIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-mono text-lg font-semibold text-gradient">Ankit.dev</span>

        <p className="text-gray-600 text-xs flex items-center gap-1">
          Built with <Heart size={11} className="text-cyan mx-0.5" /> by Ankit Kumar Jha
        </p>

        <div className="flex items-center gap-4">
          {[
            { icon: GithubIcon, href: 'https://github.com/Ank1509', label: 'GitHub' },
            { icon: LinkedinIcon, href: 'https://www.linkedin.com/in/ankit-jha-97707b244/', label: 'LinkedIn' },
            { icon: LeetcodeIcon, href: 'https://leetcode.com/u/Ankit0915/', label: 'LeetCode' },
            { icon: Mail, href: 'mailto:ankitjha0915@gmail.com', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-gray-600 hover:text-cyan transition-colors duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
