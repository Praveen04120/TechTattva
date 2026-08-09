import { useState, useEffect } from 'react';
import { StorageService } from '../data/storage';
import type {
  EventItem,
  PartnerItem,
  GalleryAlbum,
  OpportunityItem,
  ContactMessage,
  StatisticData,
  WebsiteSettings
} from '../types';

export function useTechTattvaData() {
  const [stats, setStats] = useState<StatisticData>(StorageService.getStats());
  const [settings, setSettings] = useState<WebsiteSettings>(StorageService.getSettings());
  const [events, setEvents] = useState<EventItem[]>(StorageService.getEvents());
  const [partners, setPartners] = useState<PartnerItem[]>(StorageService.getPartners());
  const [gallery, setGallery] = useState<GalleryAlbum[]>(StorageService.getGallery());
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>(StorageService.getOpportunities());
  const [messages, setMessages] = useState<ContactMessage[]>(StorageService.getMessages());

  const refresh = () => {
    setStats(StorageService.getStats());
    setSettings(StorageService.getSettings());
    setEvents(StorageService.getEvents());
    setPartners(StorageService.getPartners());
    setGallery(StorageService.getGallery());
    setOpportunities(StorageService.getOpportunities());
    setMessages(StorageService.getMessages());
  };

  useEffect(() => {
    const handleDataChange = () => {
      refresh();
    };

    window.addEventListener('techtattva_data_changed', handleDataChange);
    return () => {
      window.removeEventListener('techtattva_data_changed', handleDataChange);
    };
  }, []);

  return {
    stats,
    settings,
    events,
    partners,
    gallery,
    opportunities,
    messages,
    refresh
  };
}
