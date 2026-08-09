import { useState, useEffect } from 'react';
import { useTechTattvaData } from './hooks/useTechTattvaData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { JoinModal } from './components/JoinModal';
import { EventDetailModal } from './components/EventDetailModal';
import { LightboxModal } from './components/LightboxModal';

// Pages
import { Home } from './pages/Home';
import { AboutPage } from './pages/AboutPage';
import { EventsPage } from './pages/EventsPage';
import { PartnersPage } from './pages/PartnersPage';
import { GalleryPage } from './pages/GalleryPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { ContactPage } from './pages/ContactPage';

// Admin
import { AdminLayout } from './admin/AdminLayout';
import { AdminDashboard } from './admin/AdminDashboard';
import { AdminEvents } from './admin/AdminEvents';
import { AdminPartners } from './admin/AdminPartners';
import { AdminGallery } from './admin/AdminGallery';
import { AdminOpportunities } from './admin/AdminOpportunities';
import { AdminContent } from './admin/AdminContent';
import { AdminMessages } from './admin/AdminMessages';

import type { EventItem, GalleryPhoto } from './types';

export function App() {
  const {
    stats,
    settings,
    events,
    partners,
    gallery,
    opportunities,
    messages
  } = useTechTattvaData();

  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminTab, setAdminTab] = useState<string>('dashboard');

  // Modals state
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  
  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Handle URL hash / path navigation for /admin route
  useEffect(() => {
    const checkLocation = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path.startsWith('/admin') || hash.includes('admin')) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
    };
    checkLocation();
    window.addEventListener('popstate', checkLocation);
    window.addEventListener('hashchange', checkLocation);
    return () => {
      window.removeEventListener('popstate', checkLocation);
      window.removeEventListener('hashchange', checkLocation);
    };
  }, []);

  const handleExitAdmin = () => {
    setIsAdmin(false);
    if (window.location.pathname.startsWith('/admin') || window.location.hash.includes('admin')) {
      window.history.pushState({}, '', '/');
    }
  };

  const handleOpenLightbox = (photos: (GalleryPhoto | string)[], index: number) => {
    const formattedPhotos: GalleryPhoto[] = photos.map((p, i) => {
      if (typeof p === 'string') {
        return { id: `p-modal-${i}`, url: p, caption: '' };
      }
      return p;
    });
    setLightboxPhotos(formattedPhotos);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const unreadMessagesCount = messages.filter(m => m.status === 'unread').length;

  // Render Admin View if isAdmin is true
  if (isAdmin) {
    return (
      <AdminLayout
        currentTab={adminTab}
        setCurrentTab={setAdminTab}
        onExitAdmin={handleExitAdmin}
        unreadMessagesCount={unreadMessagesCount}
      >
        {adminTab === 'dashboard' && (
          <AdminDashboard
            stats={stats}
            events={events}
            partners={partners}
            gallery={gallery}
            opportunities={opportunities}
            messages={messages}
            setCurrentTab={setAdminTab}
          />
        )}
        {adminTab === 'events' && <AdminEvents events={events} />}
        {adminTab === 'partners' && <AdminPartners partners={partners} />}
        {adminTab === 'gallery' && <AdminGallery albums={gallery} />}
        {adminTab === 'opportunities' && <AdminOpportunities opportunities={opportunities} />}
        {adminTab === 'messages' && <AdminMessages messages={messages} />}
        {adminTab === 'content' && <AdminContent settings={settings} stats={stats} />}
      </AdminLayout>
    );
  }

  // Render Public Website
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FAFC]">
      {/* Sticky Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenJoinModal={() => setJoinModalOpen(true)}
      />

      {/* Main Content Area based on activeTab */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <Home
            stats={stats}
            settings={settings}
            events={events}
            partners={partners}
            gallery={gallery}
            opportunities={opportunities}
            setActiveTab={setActiveTab}
            onOpenJoinModal={() => setJoinModalOpen(true)}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage
            settings={settings}
            stats={stats}
            onOpenJoinModal={() => setJoinModalOpen(true)}
          />
        )}

        {activeTab === 'events' && (
          <EventsPage
            events={events}
            onSelectEvent={(evt) => setSelectedEvent(evt)}
          />
        )}

        {activeTab === 'partners' && (
          <PartnersPage
            partners={partners}
            onOpenContact={() => {
              setActiveTab('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryPage
            albums={gallery}
            onOpenLightbox={(photos, idx) => handleOpenLightbox(photos, idx)}
          />
        )}

        {activeTab === 'opportunities' && (
          <OpportunitiesPage
            opportunities={opportunities}
            onOpenJoinModal={() => setJoinModalOpen(true)}
          />
        )}

        {activeTab === 'contact' && <ContactPage />}
      </main>

      {/* Global Footer */}
      <Footer
        settings={settings}
        setActiveTab={setActiveTab}
        onOpenJoinModal={() => setJoinModalOpen(true)}
      />

      {/* Global Modals */}
      <JoinModal
        isOpen={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
        settings={settings}
      />

      <EventDetailModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onOpenLightbox={(photos, idx) => handleOpenLightbox(photos, idx)}
      />

      <LightboxModal
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </div>
  );
}

export default App;
