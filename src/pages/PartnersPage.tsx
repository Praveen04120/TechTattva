import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { PartnerItem, PartnerCategory } from '../types';

interface PartnersPageProps {
  partners: PartnerItem[];
  onOpenContact: () => void;
}

export const PartnersPage: React.FC<PartnersPageProps> = ({ partners, onOpenContact }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | PartnerCategory>('all');

  const filteredPartners = partners.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    return true;
  });

  const categories: { id: 'all' | PartnerCategory; label: string }[] = [
    { id: 'all', label: 'All Partners' },
    { id: 'community', label: 'Community Partners' },
    { id: 'company', label: 'Company Partners' },
    { id: 'platform', label: 'Platform Partners' },
    { id: 'sponsor', label: 'Sponsors' },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EEF6FF] to-[#F8FAFC] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            Our Ecosystem
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-[#0B1B3A]">
            Partners & Industry Collaborators
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            TechTattva proudly collaborates with developer student clubs, technology startups, cloud platforms, and event sponsors across India.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#0B1B3A] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPartners.map((partner) => (
            <div
              key={partner.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  {/* Category badge */}
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                    partner.category === 'community'
                      ? 'bg-blue-100 text-blue-700'
                      : partner.category === 'company'
                      ? 'bg-cyan-100 text-cyan-700'
                      : partner.category === 'platform'
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-amber-100 text-amber-700'
                  }`}>
                    {partner.category}
                  </span>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    partner.status === 'current' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {partner.status === 'current' ? 'Active Partner' : 'Past Partner'}
                  </span>
                </div>

                {/* Partner Emblem & Name */}
                <div className="flex items-center gap-4 pt-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold font-heading text-2xl flex items-center justify-center shadow-md shrink-0">
                    {partner.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-heading text-[#0B1B3A] group-hover:text-[#2563EB] transition-colors">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-slate-500 capitalize">{partner.category} Organization</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {partner.description || 'Valued ecosystem partner supporting TechTattva hackathons and technology initiatives.'}
                </p>
              </div>

              {partner.website && (
                <div className="pt-4 mt-4 border-t border-slate-100 flex justify-end">
                  <a
                    href={partner.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
                  >
                    <span>Visit Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Partner Callout Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#0B1B3A] to-[#2563EB] rounded-3xl p-8 sm:p-12 text-white flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading">
              Partner With TechTattva
            </h3>
            <p className="text-slate-200 text-sm max-w-xl">
              Are you a developer community, startup, tech platform, or brand? Co-host hackathons, offer bounties, or sponsor developer talent.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="px-8 py-4 rounded-2xl font-bold text-[#0B1B3A] bg-cyan-400 hover:bg-cyan-300 transition-colors shadow-lg shrink-0 text-sm"
          >
            Become a Partner
          </button>
        </div>

      </div>
    </div>
  );
};
