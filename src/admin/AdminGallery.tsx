import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X } from 'lucide-react';
import { StorageService } from '../data/storage';
import type { GalleryAlbum, GalleryPhoto } from '../types';

interface AdminGalleryProps {
  albums: GalleryAlbum[];
}

export const AdminGallery: React.FC<AdminGalleryProps> = ({ albums }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);

  const [formState, setFormState] = useState<{
    title: string;
    eventDate: string;
    category: string;
    coverImage: string;
    description: string;
    photoUrls: string; // newline separated
  }>({
    title: '',
    eventDate: '',
    category: 'Hackathon',
    coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
    description: '',
    photoUrls: ''
  });

  const handleOpenAddModal = () => {
    setEditingAlbum(null);
    setFormState({
      title: '',
      eventDate: 'May 2026',
      category: 'Hackathon',
      coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800',
      description: 'Photos from TechTattva community event.',
      photoUrls: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200\nhttps://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (alb: GalleryAlbum) => {
    setEditingAlbum(alb);
    setFormState({
      title: alb.title,
      eventDate: alb.eventDate,
      category: alb.category,
      coverImage: alb.coverImage,
      description: alb.description,
      photoUrls: alb.photos.map(p => p.url).join('\n')
    });
    setIsModalOpen(true);
  };

  const handleDeleteAlbum = (id: string) => {
    if (window.confirm('Delete this photo album?')) {
      StorageService.deleteGalleryAlbum(id);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const urls = formState.photoUrls.split('\n').map(s => s.trim()).filter(Boolean);
    const photos: GalleryPhoto[] = urls.map((url, i) => ({
      id: `p-${Date.now()}-${i}`,
      url,
      caption: `${formState.title} - Photo ${i + 1}`
    }));

    const albumToSave: GalleryAlbum = {
      id: editingAlbum ? editingAlbum.id : `alb-${Date.now()}`,
      title: formState.title.trim(),
      eventDate: formState.eventDate.trim(),
      category: formState.category.trim(),
      coverImage: formState.coverImage.trim(),
      description: formState.description.trim(),
      photos: photos.length > 0 ? photos : (editingAlbum ? editingAlbum.photos : []),
      isFeatured: true
    };

    StorageService.saveGalleryAlbum(albumToSave);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-heading text-slate-900">
            Gallery Management
          </h1>
          <p className="text-xs text-slate-500">
            Create photo albums, manage cover pictures, and add event photos.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Album</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((alb) => (
          <div key={alb.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="relative aspect-video bg-slate-900">
                <img src={alb.coverImage} alt={alb.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-black/60 text-white text-[10px] font-bold backdrop-blur-md">
                  {alb.photos.length} Photos
                </div>
              </div>

              <div className="p-5 space-y-2">
                <div className="text-[11px] font-semibold text-emerald-600">{alb.eventDate} • {alb.category}</div>
                <h3 className="text-base font-bold font-heading text-slate-900">{alb.title}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">{alb.description}</p>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">{alb.photos.length} photos inside</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleOpenEditModal(alb)}
                  className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteAlbum(alb.id)}
                  className="p-1.5 rounded-lg text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold font-heading text-slate-900 mb-4">
              {editingAlbum ? 'Edit Album' : 'Create New Album'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Album Title *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Event Date *</label>
                  <input
                    type="text"
                    required
                    value={formState.eventDate}
                    onChange={(e) => setFormState({ ...formState, eventDate: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Category *</label>
                  <input
                    type="text"
                    required
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Cover Image URL *</label>
                <input
                  type="url"
                  required
                  value={formState.coverImage}
                  onChange={(e) => setFormState({ ...formState, coverImage: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Photo URLs (One per line)</label>
                <textarea
                  rows={4}
                  placeholder="https://images.unsplash.com/photo-1..."
                  value={formState.photoUrls}
                  onChange={(e) => setFormState({ ...formState, photoUrls: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono text-[11px]"
                />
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
                  className="px-6 py-2.5 rounded-xl text-white font-bold bg-emerald-600 hover:bg-emerald-700 shadow-md"
                >
                  Save Album
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
