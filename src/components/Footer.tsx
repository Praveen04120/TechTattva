import React from 'react';
import { MessageSquare, Send, Heart, Globe, Share2, Code } from 'lucide-react';
import type { WebsiteSettings } from '../types';
import logoImg from '../assets/logo.png';

interface FooterProps {
  settings: WebsiteSettings;
  setActiveTab: (tab: string) => void;
  onOpenJoinModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  settings,
  setActiveTab,
  onOpenJoinModal
}) => {
  return (
    <footer className="bg-[#0B1B3A] text-slate-300 relative overflow-hidden pt-16 pb-12 border-t border-slate-800">
      {/* Decorative background lights */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: TechTattva Brand & Vision */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="TechTattva Logo"
                className="w-10 h-10 object-contain rounded-xl shadow-lg shadow-blue-500/20"
              />
              <span className="text-2xl font-extrabold font-heading text-white tracking-tight">
                Tech<span className="text-cyan-400">Tattva</span>
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              TechTattva is a premier technology community in India connecting students, developers, builders, companies and opportunities through hackathons, internships, placements, and collaborative learning.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={settings.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#2563EB] hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#E1306C] hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Instagram"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#5865F2] hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="Discord"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-[#25D366] hover:text-white flex items-center justify-center text-slate-400 transition-colors"
                aria-label="WhatsApp"
              >
                <Send className="w-4 h-4" />
              </a>
              <a
                href={settings.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-800/80 hover:bg-white hover:text-slate-900 flex items-center justify-center text-slate-400 transition-colors"
                aria-label="GitHub"
              >
                <Code className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-white font-semibold font-heading text-base mb-4 tracking-wide uppercase text-xs text-cyan-400">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {['Home', 'About', 'Events', 'Partners', 'Gallery', 'Opportunities', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      setActiveTab(item.toLowerCase());
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Community Initiatives */}
          <div>
            <h4 className="text-white font-semibold font-heading text-base mb-4 tracking-wide uppercase text-xs text-cyan-400">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>National Hackathons</li>
              <li>Community Partnerships</li>
              <li>Internship Pipeline</li>
              <li>Placement Drives</li>
              <li>Tech Workshops</li>
              <li>Open Source Projects</li>
            </ul>
          </div>

          {/* Col 4: Action Box */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold font-heading text-base mb-4 tracking-wide uppercase text-xs text-cyan-400">
              Join Ecosystem
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Connect with 550+ active builders and participate in hackathons across India.
            </p>
            <button
              onClick={onOpenJoinModal}
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#0B1B3A] bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-md"
            >
              Become a Member
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 TechTattva Community. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built by the community, for the community</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 ml-1 inline" />
          </div>
        </div>
      </div>
    </footer>
  );
};
