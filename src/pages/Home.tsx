import React, { useState, useEffect } from 'react';
import { 
  Users, Trophy, Zap, Award, ArrowRight, CheckCircle2, Briefcase, 
  Sparkles, Code, Globe, ShieldCheck, ChevronRight, Target, Mail
} from 'lucide-react';
import { CircuitBackground } from '../components/CircuitBackground';
import type { 
  StatisticData, 
  WebsiteSettings, 
  EventItem, 
  PartnerItem, 
  GalleryAlbum, 
  OpportunityItem 
} from '../types';

interface HomeProps {
  stats: StatisticData;
  settings: WebsiteSettings;
  events: EventItem[];
  partners: PartnerItem[];
  gallery: GalleryAlbum[];
  opportunities: OpportunityItem[];
  setActiveTab: (tab: string) => void;
  onOpenJoinModal: () => void;
  onSelectEvent: (event: EventItem) => void;
}

export const Home: React.FC<HomeProps> = ({
  stats,
  settings,
  events,
  partners,
  gallery,
  opportunities,
  setActiveTab,
  onOpenJoinModal,
  onSelectEvent
}) => {
  // Counter animation state
  const [counts, setCounts] = useState({
    members: 0,
    partnerships: 0,
    reach: 0,
    hackathons: 0
  });

  useEffect(() => {
    const duration = 1500;
    const steps = 30;
    const stepTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        members: Math.min(Math.floor(stats.activeMembers * progress), stats.activeMembers),
        partnerships: Math.min(Math.floor(stats.hackathonPartnerships * progress), stats.hackathonPartnerships),
        reach: Math.min(Math.floor(stats.eventReach * progress), stats.eventReach),
        hackathons: Math.min(Math.floor(stats.conductedHackathons * progress), stats.conductedHackathons),
      });

      if (step >= steps) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [stats]);

  const featuredEvents = events.filter(e => e.isFeatured).slice(0, 3);
  const featuredAlbums = gallery.filter(g => g.isFeatured).slice(0, 3);
  const featuredOpportunities = opportunities.filter(o => o.isFeatured).slice(0, 3);

  // Group partners by category
  const communityPartners = partners.filter(p => p.category === 'community');
  const companyPartners = partners.filter(p => p.category === 'company');
  const platformPartners = partners.filter(p => p.category === 'platform');
  const sponsors = partners.filter(p => p.category === 'sponsor');

  return (
    <div className="relative overflow-hidden bg-[#F8FAFC]">
      {/* ================= HERO SECTION ================= */}
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#EEF6FF] via-[#F4F8FF] to-[#F8FAFC]">
        <CircuitBackground />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto space-y-6">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-blue-200/80 shadow-sm text-xs font-bold text-[#2563EB] backdrop-blur-md animate-float">
              <Sparkles className="w-4 h-4 text-cyan-500 fill-cyan-400" />
              <span>India's Fast-Growing Tech Community</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold font-heading text-[#0B1B3A] tracking-tight leading-[1.1]">
              Building India's Next Generation of{' '}
              <span className="gradient-text-blue">
                Tech Builders
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
              {settings.heroSubheadline}
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenJoinModal}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-[#2563EB] via-[#0B1B3A] to-[#7C3AED] hover:from-[#1D4ED8] hover:to-[#6D28D9] shadow-xl shadow-blue-500/25 transition-all transform hover:-translate-y-1 active:translate-y-0 text-base flex items-center justify-center gap-2"
              >
                <span>Join the Community</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  setActiveTab('events');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 shadow-sm transition-all text-base flex items-center justify-center gap-2"
              >
                <span>Explore Events</span>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* Hero Quick Highlights Badges */}
            <div className="pt-10 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600">
              <div className="flex items-center gap-2 bg-white/70 px-3.5 py-1.5 rounded-full border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-blue-600" />
                <span>550+ Active Members</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 px-3.5 py-1.5 rounded-full border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-cyan-600" />
                <span>10+ Community Partnerships</span>
              </div>
              <div className="flex items-center gap-2 bg-white/70 px-3.5 py-1.5 rounded-full border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-purple-600" />
                <span>Hackathons & Career Pipeline</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= STATISTICS SECTION ================= */}
      <section className="relative py-12 bg-white border-y border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Stat 1 */}
            <div className="text-center p-6 rounded-2xl bg-[#F4F8FF]/80 border border-blue-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-[#2563EB] mx-auto flex items-center justify-center mb-3">
                <Users className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
                {counts.members}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Active Members
              </p>
            </div>

            {/* Stat 2 */}
            <div className="text-center p-6 rounded-2xl bg-[#EEF6FF]/80 border border-cyan-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-600 mx-auto flex items-center justify-center mb-3">
                <Trophy className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
                {counts.partnerships}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Hackathon Partnerships
              </p>
            </div>

            {/* Stat 3 */}
            <div className="text-center p-6 rounded-2xl bg-[#F5F3FF]/80 border border-purple-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-600/10 text-[#7C3AED] mx-auto flex items-center justify-center mb-3">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
                {counts.reach}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Event Reach
              </p>
            </div>

            {/* Stat 4 */}
            <div className="text-center p-6 rounded-2xl bg-amber-50/80 border border-amber-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-600 mx-auto flex items-center justify-center mb-3">
                <Award className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
                {counts.hackathons}+
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider mt-1">
                Conducted Hackathon
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= ABOUT SECTION & ECOSYSTEM ================= */}
      <section className="py-20 bg-gradient-to-b from-[#F8FAFC] via-[#EEF6FF]/40 to-[#F8FAFC] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
              About TechTattva
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
              An Ecosystem Built for Technology Builders
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              TechTattva is a technology community built to help students, developers and enthusiasts learn, build, collaborate and grow.
            </p>
          </div>

          {/* 5-Step Ecosystem Diagram: Learn -> Build -> Compete -> Connect -> Grow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
            {[
              {
                step: '01',
                title: 'Learn',
                desc: 'Master cutting-edge tech stacks through hands-on community workshops and peer study circles.',
                color: 'from-blue-500 to-cyan-500'
              },
              {
                step: '02',
                title: 'Build',
                desc: 'Collaborate on open-source projects, real-world apps, and hackathon prototypes.',
                color: 'from-cyan-500 to-teal-500'
              },
              {
                step: '03',
                title: 'Compete',
                desc: 'Participate in national hackathons and inter-college coding sprints.',
                color: 'from-purple-500 to-indigo-500'
              },
              {
                step: '04',
                title: 'Connect',
                desc: 'Network with industry leaders, founders, mentors, and fellow developers.',
                color: 'from-violet-500 to-purple-600'
              },
              {
                step: '05',
                title: 'Grow',
                desc: 'Access internship pipelines, placement opportunities, and career accelerator drives.',
                color: 'from-amber-500 to-orange-500'
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${item.color} text-white font-extrabold font-heading text-sm flex items-center justify-center shadow-md`}>
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-[#0B1B3A]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {idx < 4 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <ChevronRight className="w-6 h-6 text-slate-300" />
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= OUR VISION ================= */}
      <section className="py-20 bg-[#0B1B3A] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Target className="w-4 h-4" />
                <span>Our Vision</span>
              </span>

              <h2 className="text-3xl sm:text-5xl font-extrabold font-heading leading-tight">
                To build India's leading technology community.
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                "{settings.visionStatement}"
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Helping members discover high-growth internships and placement drives.',
                  'Supporting student participation in premier national & international hackathons.',
                  'Connecting developers with innovative startups, platforms, and industry collaborators.',
                  'Conducting regular workshops, technical sessions, and community jam nights.'
                ].map((point, i) => (
                  <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Vision Visual Box */}
            <div className="relative">
              <div className="bg-gradient-to-tr from-blue-900/60 to-purple-900/60 p-8 rounded-3xl border border-slate-700/80 backdrop-blur-xl shadow-2xl space-y-6">
                <div className="flex items-center justify-between pb-6 border-b border-slate-700/60">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold uppercase">Community Focus</span>
                    <h3 className="text-xl font-bold font-heading text-white">Empower Every Builder</h3>
                  </div>
                  <Sparkles className="w-8 h-8 text-cyan-400" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-2xl font-bold font-heading text-cyan-400">100%</span>
                    <p className="text-xs text-slate-300 mt-0.5">Free & Open Access for Students</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                    <span className="text-2xl font-bold font-heading text-purple-400">10+</span>
                    <p className="text-xs text-slate-300 mt-0.5">Hackathon Partnerships</p>
                  </div>
                </div>

                <p className="text-xs text-slate-400 italic">
                  *TechTattva is dedicated to creating accessible career acceleration pipelines without financial barriers.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= WHY JOIN TECHTATTVA (8 BENEFITS) ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
              Community Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
              Why Join TechTattva?
            </h2>
            <p className="text-slate-600 text-base">
              Everything you need to accelerate your engineering journey, build your portfolio, and land opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: '1. Hackathons',
                desc: 'Participate in and discover hackathons and technical competitions across India.',
                icon: Trophy,
                color: 'text-amber-500 bg-amber-50'
              },
              {
                title: '2. Internships',
                desc: 'Discover internship opportunities and gain direct connections with hiring teams.',
                icon: Briefcase,
                color: 'text-blue-600 bg-blue-50'
              },
              {
                title: '3. Placement Opportunities',
                desc: 'Get access to relevant career drives and early software engineering placement alerts.',
                icon: Award,
                color: 'text-emerald-600 bg-emerald-50'
              },
              {
                title: '4. Networking',
                desc: 'Connect with developers, students, founders, and industry professionals.',
                icon: Users,
                color: 'text-purple-600 bg-purple-50'
              },
              {
                title: '5. Technical Events',
                desc: 'Attend and participate in technology workshops, summits, and live teardowns.',
                icon: Zap,
                color: 'text-cyan-600 bg-cyan-50'
              },
              {
                title: '6. Build Together',
                desc: 'Collaborate on real-world projects and learn alongside ambitious peer builders.',
                icon: Code,
                color: 'text-indigo-600 bg-indigo-50'
              },
              {
                title: '7. Growing Ecosystem',
                desc: 'Become an active member of India’s vibrant developer and student ecosystem.',
                icon: Globe,
                color: 'text-violet-600 bg-violet-50'
              },
              {
                title: '8. Industry Exposure',
                desc: 'Interact with corporate partners, cloud platforms, and tech organizations.',
                icon: ShieldCheck,
                color: 'text-rose-600 bg-rose-50'
              }
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="space-y-3">
                    <div className={`w-12 h-12 rounded-xl ${card.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold font-heading text-[#0B1B3A]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ================= FEATURED EVENTS SECTION ================= */}
      <section className="py-20 bg-[#F4F8FF]/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
                Event Highlights
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A] mt-2">
                Hackathons & Community Events
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('events');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>View All Events</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => onSelectEvent(evt)}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={evt.banner}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase ${
                        evt.type === 'conducted' ? 'bg-blue-600 text-white' : 'bg-purple-600 text-white'
                      }`}>
                        {evt.type === 'conducted' ? 'TechTattva' : 'Community Partner'}
                      </span>
                      <span className="px-2.5 py-1 text-[10px] font-semibold rounded-full bg-black/60 text-white backdrop-blur-md">
                        {evt.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-xs font-semibold text-blue-600">{evt.date} • {evt.location}</div>
                    <h3 className="text-lg font-bold font-heading text-[#0B1B3A] line-clamp-1 group-hover:text-[#2563EB] transition-colors">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {evt.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">{evt.participantCount}+ Reach</span>
                  <span className="font-bold text-[#2563EB] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    View Event →
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= PARTNERS & ECOSYSTEM SECTION ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
              Our Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A]">
              Trusted Partners & Collaborators
            </h2>
            <p className="text-slate-600 text-base">
              TechTattva collaborates with premier community networks, cloud platforms, companies, and event sponsors.
            </p>
          </div>

          <div className="space-y-12">
            {/* Community Partners */}
            {communityPartners.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 text-center">
                  Community Partners
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {communityPartners.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-blue-300 transition-all flex flex-col items-center justify-center text-center group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center font-bold font-heading text-lg mb-2">
                        {p.name.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-800 group-hover:text-blue-600">
                        {p.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Company & Platform Partners */}
            {(companyPartners.length > 0 || platformPartners.length > 0) && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4 text-center">
                  Company & Platform Partners
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {[...companyPartners, ...platformPartners, ...sponsors].map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-cyan-300 transition-all flex flex-col items-center justify-center text-center group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-cyan-600/10 text-cyan-600 flex items-center justify-center font-bold font-heading text-lg mb-2">
                        {p.name.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-800 group-hover:text-cyan-600">
                        {p.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => {
                setActiveTab('partners');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
            >
              <span>Explore All Partners</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* ================= GALLERY PREVIEW ================= */}
      <section className="py-20 bg-[#F5F3FF]/60 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
                Community Moments
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A] mt-2">
                Event Gallery
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-purple-600 hover:text-purple-700"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredAlbums.map((alb) => (
              <div
                key={alb.id}
                onClick={() => {
                  setActiveTab('gallery');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-900">
                  <img
                    src={alb.coverImage}
                    alt={alb.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-bold backdrop-blur-md">
                    {alb.photos.length} Photos
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <div className="text-xs font-semibold text-purple-600">{alb.eventDate} • {alb.category}</div>
                  <h3 className="text-lg font-bold font-heading text-[#0B1B3A] group-hover:text-purple-600 transition-colors">
                    {alb.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {alb.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= OPPORTUNITIES PREVIEW ================= */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-wider">
                Opportunity Hub
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#0B1B3A] mt-2">
                Internships & Placements
              </h2>
            </div>
            <button
              onClick={() => {
                setActiveTab('opportunities');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700"
            >
              <span>View All Opportunities</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredOpportunities.map((opp) => (
              <div
                key={opp.id}
                className="bg-[#F8FAFC] rounded-3xl p-6 border border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase rounded-full bg-emerald-100 text-emerald-800">
                      {opp.category}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      Deadline: {opp.deadline}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-[#0B1B3A]">
                    {opp.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-600">
                    {opp.organization} • {opp.location}
                  </p>

                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                    {opp.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-600">
                    {opp.stipendOrReward || 'Active Opening'}
                  </span>
                  <button
                    onClick={() => {
                      setActiveTab('opportunities');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-bold text-[#2563EB] hover:underline"
                  >
                    Apply Now →
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= FINAL JOIN CTA ================= */}
      <section className="py-20 bg-gradient-to-r from-[#0B1B3A] via-[#1E3A8A] to-[#6366F1] text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-cyan-300 border border-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Ready to Grow Your Tech Career?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight leading-tight">
            Join TechTattva Community Today
          </h2>

          <p className="text-slate-200 text-base max-w-2xl mx-auto leading-relaxed">
            Be part of India's fast-growing developer network. Connect with 550+ active members, build projects, and access exclusive career drives.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenJoinModal}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-[#0B1B3A] bg-cyan-400 hover:bg-cyan-300 shadow-xl transition-all transform hover:-translate-y-1 text-base flex items-center justify-center gap-2"
            >
              <span>Join the Community Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => {
                setActiveTab('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 shadow-sm transition-all text-base flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Partner With Us</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
