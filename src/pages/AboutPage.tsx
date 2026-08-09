import React from 'react';
import { Target, Zap, CheckCircle2, ArrowRight, HeartHandshake } from 'lucide-react';
import type { WebsiteSettings, StatisticData } from '../types';
import { CircuitBackground } from '../components/CircuitBackground';

interface AboutPageProps {
  settings: WebsiteSettings;
  stats: StatisticData;
  onOpenJoinModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ settings, stats, onOpenJoinModal }) => {
  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="relative py-16 bg-gradient-to-b from-[#EEF6FF] to-[#F8FAFC] overflow-hidden">
        <CircuitBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            About TechTattva
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-[#0B1B3A]">
            Empower. Collaborate. Innovate.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            TechTattva is built by technology enthusiasts for developers, students, and innovation leaders across India.
          </p>
        </div>
      </section>

      {/* Main Mission & Core Pillars */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold font-heading text-[#0B1B3A]">
              Our Core Mission
            </h2>
            <p className="text-slate-600 leading-relaxed text-base">
              {settings.aboutMission}
            </p>

            <div className="space-y-3 pt-2">
              {[
                'Build one of India’s strongest and most active technology communities.',
                'Help community members find high-impact internships and project roles.',
                'Support members with placement pipelines and career mentorship.',
                'Enable student and developer participation in national & international hackathons.',
                'Conduct & co-host technology events, workshops, and open-source jams.'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-3xl bg-blue-50/80 border border-blue-100 text-center space-y-2">
              <span className="text-4xl font-extrabold font-heading text-[#2563EB]">{stats.activeMembers}+</span>
              <p className="text-xs font-bold uppercase text-slate-500">Active Members</p>
            </div>
            <div className="p-6 rounded-3xl bg-cyan-50/80 border border-cyan-100 text-center space-y-2">
              <span className="text-4xl font-extrabold font-heading text-cyan-600">{stats.hackathonPartnerships}+</span>
              <p className="text-xs font-bold uppercase text-slate-500">Hackathon Partnerships</p>
            </div>
            <div className="p-6 rounded-3xl bg-purple-50/80 border border-purple-100 text-center space-y-2">
              <span className="text-4xl font-extrabold font-heading text-purple-600">{stats.eventReach}+</span>
              <p className="text-xs font-bold uppercase text-slate-500">Event Reach</p>
            </div>
            <div className="p-6 rounded-3xl bg-amber-50/80 border border-amber-100 text-center space-y-2">
              <span className="text-4xl font-extrabold font-heading text-amber-600">{stats.conductedHackathons}+</span>
              <p className="text-xs font-bold uppercase text-slate-500">National Hackathons</p>
            </div>
          </div>

        </div>
      </section>

      {/* Community Values */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
              Core Principles
            </span>
            <h2 className="text-3xl font-extrabold font-heading text-[#0B1B3A]">
              What Drives TechTattva?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-[#0B1B3A]">1. Open Accessibility</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We believe tech education, community mentorship, and hackathon guidance must be accessible to every passionate student regardless of institution rank.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-600/10 text-cyan-600 flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-[#0B1B3A]">2. Peer Collaboration</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Great software is built by teams. We foster a supportive environment where senior developers mentor juniors and builders form hackathon teams.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-600/10 text-purple-600 flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-[#0B1B3A]">3. Real Career Impact</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We focus on tangible outcomes: verified open-source contributions, real hackathon prizes, verified internship referrals, and placement opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-[#0B1B3A] to-[#2563EB] rounded-3xl p-10 text-white space-y-6 shadow-xl">
          <h2 className="text-3xl font-extrabold font-heading">
            Be Part of TechTattva Community
          </h2>
          <p className="text-slate-200 text-sm max-w-xl mx-auto">
            Connect with 550+ active builders, participate in hackathons, and discover internships & placements.
          </p>
          <button
            onClick={onOpenJoinModal}
            className="px-8 py-3.5 rounded-2xl font-bold text-[#0B1B3A] bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-md inline-flex items-center gap-2"
          >
            <span>Join Community</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
