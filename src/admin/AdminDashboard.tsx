import React from 'react';
import { 
  Users, Calendar, Handshake, Camera, Briefcase, Mail, Plus 
} from 'lucide-react';
import type { 
  StatisticData, EventItem, PartnerItem, GalleryAlbum, OpportunityItem, ContactMessage 
} from '../types';

interface AdminDashboardProps {
  stats: StatisticData;
  events: EventItem[];
  partners: PartnerItem[];
  gallery: GalleryAlbum[];
  opportunities: OpportunityItem[];
  messages: ContactMessage[];
  setCurrentTab: (tab: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  stats,
  events,
  partners,
  gallery,
  opportunities,
  messages,
  setCurrentTab
}) => {
  const unreadCount = messages.filter(m => m.status === 'unread').length;

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Title & Quick welcome */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Admin Overview Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Manage TechTattva community website data, events, partners, gallery albums, and career opportunities.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setCurrentTab('events')}
            className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
          <button
            onClick={() => setCurrentTab('partners')}
            className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Partner</span>
          </button>
        </div>
      </div>

      {/* Metric Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div 
          onClick={() => setCurrentTab('content')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Active Members</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{stats.activeMembers}+</div>
          <span className="text-[10px] text-blue-600 font-semibold">Editable in Content</span>
        </div>

        <div 
          onClick={() => setCurrentTab('events')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Events</span>
            <Calendar className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{events.length}</div>
          <span className="text-[10px] text-purple-600 font-semibold">{events.filter(e => e.type === 'conducted').length} Conducted</span>
        </div>

        <div 
          onClick={() => setCurrentTab('partners')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Partners</span>
            <Handshake className="w-4 h-4 text-cyan-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{partners.length}</div>
          <span className="text-[10px] text-cyan-600 font-semibold">{partners.filter(p => p.category === 'community').length} Community</span>
        </div>

        <div 
          onClick={() => setCurrentTab('gallery')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Gallery Albums</span>
            <Camera className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{gallery.length}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">{gallery.reduce((acc, a) => acc + a.photos.length, 0)} Total Photos</span>
        </div>

        <div 
          onClick={() => setCurrentTab('opportunities')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Opportunities</span>
            <Briefcase className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{opportunities.length}</div>
          <span className="text-[10px] text-amber-600 font-semibold">{opportunities.filter(o => o.status === 'active').length} Active</span>
        </div>

        <div 
          onClick={() => setCurrentTab('messages')}
          className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-2 relative"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Inquiries</span>
            <Mail className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-extrabold font-heading text-slate-900">{messages.length}</div>
          <span className={`text-[10px] font-bold ${unreadCount > 0 ? 'text-rose-600' : 'text-slate-400'}`}>
            {unreadCount} Unread
          </span>
        </div>
      </div>

      {/* Two column recent tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Recent Events Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold font-heading text-slate-900">Recent Events</h3>
            <button
              onClick={() => setCurrentTab('events')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Manage All →
            </button>
          </div>

          <div className="space-y-3">
            {events.slice(0, 4).map((evt) => (
              <div key={evt.id} className="flex items-center justify-between text-xs p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div>
                  <span className="font-bold text-slate-900 block">{evt.title}</span>
                  <span className="text-slate-500 text-[11px]">{evt.date} • {evt.category}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${
                  evt.type === 'conducted' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                }`}>
                  {evt.type === 'conducted' ? 'Conducted' : 'Partner'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Partners Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold font-heading text-slate-900">Active Partners</h3>
            <button
              onClick={() => setCurrentTab('partners')}
              className="text-xs font-bold text-purple-600 hover:underline"
            >
              Manage All →
            </button>
          </div>

          <div className="space-y-3">
            {partners.slice(0, 4).map((part) => (
              <div key={part.id} className="flex items-center justify-between text-xs p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center text-xs">
                    {part.name.charAt(0)}
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">{part.name}</span>
                    <span className="text-slate-500 text-[11px] capitalize">{part.category} Partner</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-md font-bold text-[10px] bg-emerald-100 text-emerald-800 uppercase">
                  {part.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
