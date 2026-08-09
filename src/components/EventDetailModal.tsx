import React from 'react';
import { X, Calendar, MapPin, Users, ExternalLink, Sparkles } from 'lucide-react';
import type { EventItem } from '../types';

interface EventDetailModalProps {
  event: EventItem | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenLightbox?: (photos: string[], index: number) => void;
}

export const EventDetailModal: React.FC<EventDetailModalProps> = ({
  event,
  isOpen,
  onClose,
  onOpenLightbox
}) => {
  if (!isOpen || !event) return null;

  const isConductedByTechTattva = event.type === 'conducted';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-100 my-8 relative max-h-[90vh] flex flex-col">
        {/* Banner header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900 shrink-0">
          <img
            src={event.banner}
            alt={event.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3A] via-[#0B1B3A]/40 to-transparent" />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Banner content */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
                isConductedByTechTattva
                  ? 'bg-blue-600 text-white'
                  : 'bg-purple-600 text-white'
              }`}>
                {isConductedByTechTattva ? 'Conducted by TechTattva' : 'Community Partner Event'}
              </span>
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-white/20 backdrop-blur-md text-cyan-300 uppercase">
                {event.category}
              </span>
              <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase ${
                event.status === 'upcoming'
                  ? 'bg-emerald-500 text-white'
                  : event.status === 'ongoing'
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-700 text-slate-300'
              }`}>
                {event.status}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-white leading-tight">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          {/* Quick info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase">Date</span>
                <span className="text-sm font-bold text-slate-900">{event.date}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-100 text-cyan-600">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase">Location</span>
                <span className="text-sm font-bold text-slate-900">{event.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-100 text-purple-600">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-500 uppercase">Participants</span>
                <span className="text-sm font-bold text-slate-900">{event.participantCount}+ Reach</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-lg font-bold font-heading text-slate-900 mb-2">About Event</h3>
            <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-line">
              {event.fullDescription || event.shortDescription}
            </p>
          </div>

          {/* Organizer & Partners */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100">
              <span className="block text-xs font-semibold text-blue-600 uppercase tracking-wider mb-1">Organizer</span>
              <p className="text-sm font-bold text-slate-900">{event.organizer}</p>
            </div>

            {event.partnerOrganizations && event.partnerOrganizations.length > 0 && (
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
                <span className="block text-xs font-semibold text-purple-600 uppercase tracking-wider mb-1">Partners</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {event.partnerOrganizations.map((p, idx) => (
                    <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-white text-purple-900 rounded-md border border-purple-200">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Gallery Preview inside event */}
          {event.gallery && event.gallery.length > 0 && (
            <div>
              <h3 className="text-base font-bold font-heading text-slate-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Event Gallery Highlights</span>
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {event.gallery.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => onOpenLightbox && onOpenLightbox(event.gallery, i)}
                    className="relative aspect-video rounded-xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-md transition-shadow"
                  >
                    <img
                      src={imgUrl}
                      alt={`Gallery thumbnail ${i + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                      View
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Action button */}
          {event.registrationUrl && (
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Status: <span className="font-semibold text-slate-900 capitalize">{event.status}</span>
              </div>
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-[#2563EB] to-[#7C3AED] hover:from-[#1D4ED8] hover:to-[#6D28D9] shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
              >
                <span>Register / Learn More</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
