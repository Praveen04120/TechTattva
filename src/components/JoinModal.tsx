import React from 'react';
import { X, MessageSquare, Send, CheckCircle2, Cpu, ArrowRight } from 'lucide-react';
import type { WebsiteSettings } from '../types';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: WebsiteSettings;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose, settings }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] mx-auto flex items-center justify-center text-white shadow-lg shadow-blue-500/25 mb-3">
            <Cpu className="w-6 h-6 text-cyan-300" />
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-[#0B1B3A]">
            Join Tech<span className="text-[#2563EB]">Tattva</span>
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Become part of India's growing developer ecosystem with 550+ active builders.
          </p>
        </div>

        {/* Perks list */}
        <div className="space-y-2.5 mb-6 bg-slate-50/80 p-4 rounded-2xl border border-slate-200/80">
          {[
            'Access exclusive hackathons & partner competitions',
            'Get internship & placement opportunity alerts',
            'Collaborate with developers on real-world projects',
            'Attend live workshops & mentorship sessions'
          ].map((perk, i) => (
            <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{perk}</span>
            </div>
          ))}
        </div>

        {/* Join options */}
        <div className="space-y-3">
          <a
            href={settings.socialLinks.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-2xl font-bold text-white bg-[#5865F2] hover:bg-[#4752C4] shadow-lg shadow-indigo-500/20 flex items-center justify-between transition-all transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5" />
              <span>Join Discord Server</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={settings.socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 rounded-2xl font-bold text-white bg-[#25D366] hover:bg-[#20BD5A] shadow-lg shadow-emerald-500/20 flex items-center justify-between transition-all transform hover:-translate-y-0.5"
          >
            <div className="flex items-center gap-3">
              <Send className="w-5 h-5" />
              <span>Join WhatsApp Group</span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <p className="text-center text-[11px] text-slate-400 mt-5">
          By joining, you agree to TechTattva's community code of conduct.
        </p>
      </div>
    </div>
  );
};
