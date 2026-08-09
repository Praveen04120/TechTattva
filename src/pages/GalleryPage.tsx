import React, { useState } from 'react';
import { Camera, Calendar, ArrowLeft, Eye } from 'lucide-react';
import type { GalleryAlbum, GalleryPhoto } from '../types';

interface GalleryPageProps {
  albums: GalleryAlbum[];
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({ albums, onOpenLightbox }) => {
  const [selectedAlbum, setSelectedAlbum] = useState<GalleryAlbum | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', ...Array.from(new Set(albums.map((a) => a.category)))];

  const filteredAlbums = albums.filter((a) => {
    if (selectedCategory !== 'all' && a.category !== selectedCategory) return false;
    return true;
  });

  return (
    <div className="pt-28 pb-20 bg-[#F8FAFC]">
      {/* Header */}
      <section className="bg-gradient-to-b from-[#EEF6FF] to-[#F8FAFC] py-12 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="px-3.5 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider">
            Photo Gallery
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold font-heading text-[#0B1B3A]">
            Community Memories & Moments
          </h1>
          <p className="text-slate-600 text-base max-w-2xl mx-auto">
            Browse through photo albums from TechTattva national hackathons, developer meetups, workshops, and inter-college tech events.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {/* If an album is selected, show Album Detail View */}
        {selectedAlbum ? (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Back button & Album Title */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <button
                  onClick={() => setSelectedAlbum(null)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 hover:text-blue-800 mb-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Albums Catalog</span>
                </button>
                <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#0B1B3A]">
                  {selectedAlbum.title}
                </h2>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 font-medium">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedAlbum.eventDate}
                  </span>
                  <span>•</span>
                  <span>{selectedAlbum.category}</span>
                  <span>•</span>
                  <span>{selectedAlbum.photos.length} Photos</span>
                </div>
              </div>

              <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold uppercase">
                Album Gallery
              </span>
            </div>

            {/* Album Description */}
            <p className="text-slate-600 text-sm max-w-3xl leading-relaxed">
              {selectedAlbum.description}
            </p>

            {/* Photo Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {selectedAlbum.photos.map((photo, idx) => (
                <div
                  key={photo.id || idx}
                  onClick={() => onOpenLightbox(selectedAlbum.photos, idx)}
                  className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 cursor-pointer group shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Album Photo'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end text-white">
                    <p className="text-xs font-medium line-clamp-2">{photo.caption}</p>
                    <span className="text-[10px] text-cyan-300 font-bold mt-1 inline-flex items-center gap-1">
                      <Eye className="w-3 h-3" /> Click to enlarge
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Albums Catalog Grid */
          <div>
            {/* Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold capitalize transition-all ${
                    selectedCategory === cat
                      ? 'bg-purple-600 text-white shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Album Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAlbums.map((alb) => (
                <div
                  key={alb.id}
                  onClick={() => setSelectedAlbum(alb)}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 hover:border-purple-300 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={alb.coverImage}
                        alt={alb.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-bold backdrop-blur-md flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{alb.photos.length} Photos</span>
                      </div>
                    </div>

                    <div className="p-6 space-y-2">
                      <div className="text-xs font-semibold text-purple-600">
                        {alb.eventDate} • {alb.category}
                      </div>
                      <h3 className="text-xl font-bold font-heading text-[#0B1B3A] group-hover:text-purple-600 transition-colors">
                        {alb.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                        {alb.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-purple-600">
                    <span>View Album</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
