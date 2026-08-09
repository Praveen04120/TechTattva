import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ExternalLink, CheckCircle2, Search } from 'lucide-react';
import type { OpportunityItem, OpportunityCategory } from '../types';

interface OpportunitiesPageProps {
  opportunities: OpportunityItem[];
  onOpenJoinModal: () => void;
}

export const OpportunitiesPage: React.FC<OpportunitiesPageProps> = ({
  opportunities,
  onOpenJoinModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | OpportunityCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = opportunities.filter((opp) => {
    if (selectedCategory !== 'all' && opp.category !== selectedCategory) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = opp.title.toLowerCase().includes(q);
      const matchOrg = opp.organization.toLowerCase().includes(q);
      const matchDesc = opp.description.toLowerCase().includes(q);
      if (!matchTitle && !matchOrg && !matchDesc) return false;
    }
    return true;
  });

  const categories: { id: 'all' | OpportunityCategory; label: string }[] = [
    { id: 'all', label: 'All Opportunities' },
    { id: 'internship', label: 'Internships' },
    { id: 'placement', label: 'Placement Drives' },
    { id: 'hackathon', label: 'Hackathons' },
    { id: 'collaboration', label: 'Open Source & Projects' },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EEF6FF] to-[#F8FAFC] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Career & Ecosystem Hub
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-[#0B1B3A]">
            Opportunities Hub
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            Discover verified internship listings, placement referral drives, hackathon participation tracks, and open-source collaboration roles curated for TechTattva members.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Controls */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search internships, roles, orgs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-2xl w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Opportunity Cards */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <Briefcase className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 font-heading">No opportunities found</h3>
            <p className="text-xs text-slate-500 mt-1">Try selecting a different category or search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((opp) => (
              <div
                key={opp.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  
                  {/* Top info badge */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 text-xs font-bold uppercase rounded-full bg-emerald-100 text-emerald-800">
                      {opp.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Deadline: {opp.deadline}
                    </span>
                  </div>

                  {/* Title & Org */}
                  <div>
                    <h3 className="text-xl font-bold font-heading text-[#0B1B3A] group-hover:text-emerald-600 transition-colors">
                      {opp.title}
                    </h3>
                    <p className="text-xs font-bold text-slate-600 mt-1 flex items-center gap-2">
                      <span>{opp.organization}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-500 font-normal">
                        <MapPin className="w-3 h-3" />
                        {opp.location}
                      </span>
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {opp.description}
                  </p>

                  {/* Requirements */}
                  {opp.requirements && opp.requirements.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Key Requirements</span>
                      <div className="space-y-1">
                        {opp.requirements.map((req, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Footer action */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Compensation / Reward</span>
                    <span className="text-xs font-bold text-emerald-700">{opp.stipendOrReward || 'Disclosed upon application'}</span>
                  </div>

                  <a
                    href={opp.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/20 inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <span>Apply / Details</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Member Callout */}
        <div className="mt-16 bg-[#0B1B3A] rounded-3xl p-8 text-white text-center space-y-4 shadow-xl">
          <h3 className="text-2xl font-bold font-heading">Want Exclusive Internal Member Referrals?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Join the TechTattva community Discord & WhatsApp channels to receive instant notifications before opportunities are posted publicly.
          </p>
          <button
            onClick={onOpenJoinModal}
            className="px-6 py-3 rounded-xl text-xs font-bold text-[#0B1B3A] bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-md"
          >
            Join TechTattva Community
          </button>
        </div>

      </div>
    </div>
  );
};
