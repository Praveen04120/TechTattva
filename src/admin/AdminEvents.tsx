import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Star, X } from 'lucide-react';
import { StorageService } from '../data/storage';
import type { EventItem, EventStatus, EventType } from '../types';

interface AdminEventsProps {
  events: EventItem[];
}

export const AdminEvents: React.FC<AdminEventsProps> = ({ events }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);

  // Form state
  const [formState, setFormState] = useState<{
    title: string;
    type: EventType;
    category: string;
    date: string;
    location: string;
    organizer: string;
    shortDescription: string;
    fullDescription: string;
    banner: string;
    partnerOrganizations: string;
    participantCount: number;
    registrationUrl: string;
    status: EventStatus;
    isFeatured: boolean;
  }>({
    title: '',
    type: 'conducted',
    category: 'Hackathon',
    date: '',
    location: '',
    organizer: 'TechTattva Community',
    shortDescription: '',
    fullDescription: '',
    banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200',
    partnerOrganizations: '',
    participantCount: 500,
    registrationUrl: '',
    status: 'upcoming',
    isFeatured: true
  });

  const handleOpenAddModal = () => {
    setEditingEvent(null);
    setFormState({
      title: '',
      type: 'conducted',
      category: 'Hackathon',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      location: 'Hybrid / Online',
      organizer: 'TechTattva Community',
      shortDescription: '',
      fullDescription: '',
      banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200',
      partnerOrganizations: 'CloudPlatform Inc, OpenSource Network',
      participantCount: 300,
      registrationUrl: 'https://techtattva.org/events/new',
      status: 'upcoming',
      isFeatured: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (evt: EventItem) => {
    setEditingEvent(evt);
    setFormState({
      title: evt.title,
      type: evt.type,
      category: evt.category,
      date: evt.date,
      location: evt.location,
      organizer: evt.organizer,
      shortDescription: evt.shortDescription,
      fullDescription: evt.fullDescription || evt.shortDescription,
      banner: evt.banner,
      partnerOrganizations: (evt.partnerOrganizations || []).join(', '),
      participantCount: evt.participantCount,
      registrationUrl: evt.registrationUrl,
      status: evt.status,
      isFeatured: evt.isFeatured
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      StorageService.deleteEvent(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const eventToSave: EventItem = {
      id: editingEvent ? editingEvent.id : `evt-${Date.now()}`,
      title: formState.title.trim(),
      type: formState.type,
      category: formState.category.trim(),
      date: formState.date.trim(),
      location: formState.location.trim(),
      organizer: formState.organizer.trim(),
      shortDescription: formState.shortDescription.trim(),
      fullDescription: formState.fullDescription.trim(),
      banner: formState.banner.trim(),
      partnerOrganizations: formState.partnerOrganizations.split(',').map(s => s.trim()).filter(Boolean),
      participantCount: Number(formState.participantCount) || 0,
      registrationUrl: formState.registrationUrl.trim(),
      gallery: editingEvent ? editingEvent.gallery : [],
      status: formState.status,
      isFeatured: formState.isFeatured
    };

    StorageService.saveEvent(eventToSave);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Event Management
          </h1>
          <p className="text-xs text-slate-500">
            Add, edit, or delete events conducted by TechTattva or supported as a Community Partner.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Event</span>
        </button>
      </div>

      {/* Events Table / Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Event</th>
                <th className="py-3.5 px-4">Type</th>
                <th className="py-3.5 px-4">Date & Location</th>
                <th className="py-3.5 px-4">Reach</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {events.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={evt.banner}
                        alt={evt.title}
                        className="w-12 h-9 rounded-lg object-cover bg-slate-200 shrink-0"
                      />
                      <div>
                        <span className="font-bold text-slate-900 block">{evt.title}</span>
                        <span className="text-[10px] text-slate-400">{evt.category} • {evt.organizer}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      evt.type === 'conducted' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                    }`}>
                      {evt.type === 'conducted' ? 'TechTattva' : 'Community Partner'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="block font-semibold text-slate-900">{evt.date}</span>
                    <span className="text-[10px] text-slate-400">{evt.location}</span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {evt.participantCount}+
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                      evt.status === 'upcoming' ? 'bg-emerald-100 text-emerald-800' :
                      evt.status === 'ongoing' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {evt.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    {evt.isFeatured ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600">
                        <Star className="w-3 h-3 fill-amber-400" /> Featured
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400">Normal</span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(evt)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                        title="Edit event"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(evt.id)}
                        className="p-1.5 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                        title="Delete event"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative my-8 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold font-heading text-slate-900 mb-4">
              {editingEvent ? 'Edit Event' : 'Add New Event'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Event Title *</label>
                  <input
                    type="text"
                    required
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Event Type *</label>
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState({ ...formState, type: e.target.value as EventType })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold text-slate-800"
                  >
                    <option value="conducted">Conducted by TechTattva</option>
                    <option value="partner">Community Partner Event</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category *</label>
                  <input
                    type="text"
                    required
                    placeholder="Hackathon / Workshop / Summit"
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Date *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. May 15-17, 2026"
                    value={formState.date}
                    onChange={(e) => setFormState({ ...formState, date: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Location *</label>
                  <input
                    type="text"
                    required
                    placeholder="Hybrid / Online / Bangalore"
                    value={formState.location}
                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Organizer *</label>
                  <input
                    type="text"
                    required
                    value={formState.organizer}
                    onChange={(e) => setFormState({ ...formState, organizer: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Participant Reach Count</label>
                  <input
                    type="number"
                    value={formState.participantCount}
                    onChange={(e) => setFormState({ ...formState, participantCount: Number(e.target.value) })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Event Status</label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value as EventStatus })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-semibold"
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Banner Image URL *</label>
                <input
                  type="url"
                  required
                  value={formState.banner}
                  onChange={(e) => setFormState({ ...formState, banner: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Registration / Details Link</label>
                <input
                  type="url"
                  value={formState.registrationUrl}
                  onChange={(e) => setFormState({ ...formState, registrationUrl: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Partner Organizations (Comma-separated)</label>
                <input
                  type="text"
                  placeholder="CloudScale Inc, DevSphere"
                  value={formState.partnerOrganizations}
                  onChange={(e) => setFormState({ ...formState, partnerOrganizations: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Short Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={formState.shortDescription}
                  onChange={(e) => setFormState({ ...formState, shortDescription: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Full Description</label>
                <textarea
                  rows={4}
                  value={formState.fullDescription}
                  onChange={(e) => setFormState({ ...formState, fullDescription: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formState.isFeatured}
                  onChange={(e) => setFormState({ ...formState, isFeatured: e.target.checked })}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="featured" className="font-bold text-slate-700 cursor-pointer">
                  Feature this event on the Homepage
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 font-semibold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-white font-bold bg-blue-600 hover:bg-blue-700 shadow-md"
                >
                  Save Event
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
