import React, { useState } from 'react';
import { Calendar, MapPin, Users, Filter, Trophy, Search, ChevronRight } from 'lucide-react';
import type { EventItem, EventStatus, EventType } from '../types';

interface EventsPageProps {
  events: EventItem[];
  onSelectEvent: (event: EventItem) => void;
}

export const EventsPage: React.FC<EventsPageProps> = ({ events, onSelectEvent }) => {
  const [typeFilter, setTypeFilter] = useState<'all' | EventType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | EventStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = events.filter((evt) => {
    if (typeFilter !== 'all' && evt.type !== typeFilter) return false;
    if (statusFilter !== 'all' && evt.status !== statusFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = evt.title.toLowerCase().includes(q);
      const matchCategory = evt.category.toLowerCase().includes(q);
      const matchDesc = evt.shortDescription.toLowerCase().includes(q);
      if (!matchTitle && !matchCategory && !matchDesc) return false;
    }
    return true;
  });

  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EEF6FF] to-[#F8FAFC] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider">
            Events Hub
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-[#0B1B3A]">
            Hackathons & Community Events
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            Discover national hackathons, technical summits, workshops, and inter-college code sprints conducted by TechTattva or supported as Community Partners.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* Controls & Filter Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search events, topics, tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            {/* Event Type Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl w-full md:w-auto">
              <button
                onClick={() => setTypeFilter('all')}
                className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  typeFilter === 'all' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All Events
              </button>
              <button
                onClick={() => setTypeFilter('conducted')}
                className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  typeFilter === 'conducted' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                TechTattva Events
              </button>
              <button
                onClick={() => setTypeFilter('partner')}
                className={`flex-1 md:flex-none px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  typeFilter === 'partner' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Community Partner
              </button>
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 focus:outline-none"
              >
                <option value="all">All Statuses</option>
                <option value="upcoming">Upcoming</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>
            </div>

          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
            <Trophy className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 font-heading">No events match your filter</h3>
            <p className="text-xs text-slate-500 mt-1">Try clearing your search query or status filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => onSelectEvent(evt)}
                className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-blue-300 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-slate-900">
                    <img
                      src={evt.banner}
                      alt={evt.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase ${
                        evt.type === 'conducted' ? 'bg-blue-600 text-white' : 'bg-purple-600 text-white'
                      }`}>
                        {evt.type === 'conducted' ? 'TechTattva Event' : 'Community Partner'}
                      </span>
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase ${
                        evt.status === 'upcoming'
                          ? 'bg-emerald-500 text-white'
                          : evt.status === 'ongoing'
                          ? 'bg-amber-500 text-white'
                          : 'bg-slate-700 text-slate-200'
                      }`}>
                        {evt.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-blue-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {evt.date}
                      </span>
                      <span className="text-slate-400 font-normal">{evt.category}</span>
                    </div>

                    <h3 className="text-xl font-bold font-heading text-[#0B1B3A] line-clamp-1 group-hover:text-[#2563EB] transition-colors">
                      {evt.title}
                    </h3>

                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {evt.shortDescription}
                    </p>

                    <div className="pt-1 flex items-center gap-2 text-xs text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{evt.location}</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <Users className="w-3.5 h-3.5 text-blue-500" />
                    <span>{evt.participantCount}+ Reach</span>
                  </div>

                  <span className="font-bold text-[#2563EB] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    View Event Details
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
