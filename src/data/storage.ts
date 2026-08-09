import type {
  EventItem,
  PartnerItem,
  GalleryAlbum,
  OpportunityItem,
  ContactMessage,
  StatisticData,
  WebsiteSettings
} from '../types';
import {
  INITIAL_EVENTS,
  INITIAL_PARTNERS,
  INITIAL_GALLERY,
  INITIAL_OPPORTUNITIES,
  INITIAL_MESSAGES,
  INITIAL_STATS,
  INITIAL_SETTINGS
} from './mockData';

const KEYS = {
  STATS: 'techtattva_stats',
  SETTINGS: 'techtattva_settings',
  EVENTS: 'techtattva_events',
  PARTNERS: 'techtattva_partners',
  GALLERY: 'techtattva_gallery',
  OPPORTUNITIES: 'techtattva_opportunities',
  MESSAGES: 'techtattva_messages',
};

const notifyChange = () => {
  window.dispatchEvent(new Event('techtattva_data_changed'));
};

// Generic safe storage loader
function getItem<T>(key: string, defaultData: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultData;
  } catch (error) {
    console.error(`Error loading key ${key} from storage:`, error);
    return defaultData;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    notifyChange();
  } catch (error) {
    console.error(`Error setting key ${key} in storage:`, error);
  }
}

export const StorageService = {
  // Statistics
  getStats(): StatisticData {
    return getItem<StatisticData>(KEYS.STATS, INITIAL_STATS);
  },
  saveStats(stats: StatisticData): void {
    setItem(KEYS.STATS, stats);
  },

  // Website Settings
  getSettings(): WebsiteSettings {
    return getItem<WebsiteSettings>(KEYS.SETTINGS, INITIAL_SETTINGS);
  },
  saveSettings(settings: WebsiteSettings): void {
    setItem(KEYS.SETTINGS, settings);
  },

  // Events CRUD
  getEvents(): EventItem[] {
    return getItem<EventItem[]>(KEYS.EVENTS, INITIAL_EVENTS);
  },
  saveEvent(event: EventItem): void {
    const events = this.getEvents();
    const index = events.findIndex(e => e.id === event.id);
    if (index >= 0) {
      events[index] = event;
    } else {
      events.unshift(event);
    }
    setItem(KEYS.EVENTS, events);
  },
  deleteEvent(id: string): void {
    const events = this.getEvents().filter(e => e.id !== id);
    setItem(KEYS.EVENTS, events);
  },

  // Partners CRUD
  getPartners(): PartnerItem[] {
    const partners = getItem<PartnerItem[]>(KEYS.PARTNERS, INITIAL_PARTNERS);
    return partners.sort((a, b) => a.order - b.order);
  },
  savePartner(partner: PartnerItem): void {
    const partners = this.getPartners();
    const index = partners.findIndex(p => p.id === partner.id);
    if (index >= 0) {
      partners[index] = partner;
    } else {
      partners.push(partner);
    }
    setItem(KEYS.PARTNERS, partners);
  },
  deletePartner(id: string): void {
    const partners = this.getPartners().filter(p => p.id !== id);
    setItem(KEYS.PARTNERS, partners);
  },

  // Gallery CRUD
  getGallery(): GalleryAlbum[] {
    return getItem<GalleryAlbum[]>(KEYS.GALLERY, INITIAL_GALLERY);
  },
  saveGalleryAlbum(album: GalleryAlbum): void {
    const albums = this.getGallery();
    const index = albums.findIndex(a => a.id === album.id);
    if (index >= 0) {
      albums[index] = album;
    } else {
      albums.unshift(album);
    }
    setItem(KEYS.GALLERY, albums);
  },
  deleteGalleryAlbum(id: string): void {
    const albums = this.getGallery().filter(a => a.id !== id);
    setItem(KEYS.GALLERY, albums);
  },

  // Opportunities CRUD
  getOpportunities(): OpportunityItem[] {
    return getItem<OpportunityItem[]>(KEYS.OPPORTUNITIES, INITIAL_OPPORTUNITIES);
  },
  saveOpportunity(opp: OpportunityItem): void {
    const opps = this.getOpportunities();
    const index = opps.findIndex(o => o.id === opp.id);
    if (index >= 0) {
      opps[index] = opp;
    } else {
      opps.unshift(opp);
    }
    setItem(KEYS.OPPORTUNITIES, opps);
  },
  deleteOpportunity(id: string): void {
    const opps = this.getOpportunities().filter(o => o.id !== id);
    setItem(KEYS.OPPORTUNITIES, opps);
  },

  // Messages CRUD
  getMessages(): ContactMessage[] {
    return getItem<ContactMessage[]>(KEYS.MESSAGES, INITIAL_MESSAGES);
  },
  addMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>): ContactMessage {
    const messages = this.getMessages();
    const newMessage: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'unread',
    };
    messages.unshift(newMessage);
    setItem(KEYS.MESSAGES, messages);
    return newMessage;
  },
  updateMessageStatus(id: string, status: ContactMessage['status']): void {
    const messages = this.getMessages();
    const target = messages.find(m => m.id === id);
    if (target) {
      target.status = status;
      setItem(KEYS.MESSAGES, messages);
    }
  },
  deleteMessage(id: string): void {
    const messages = this.getMessages().filter(m => m.id !== id);
    setItem(KEYS.MESSAGES, messages);
  },

  // Reset to default seed mock data
  resetAll(): void {
    localStorage.removeItem(KEYS.STATS);
    localStorage.removeItem(KEYS.SETTINGS);
    localStorage.removeItem(KEYS.EVENTS);
    localStorage.removeItem(KEYS.PARTNERS);
    localStorage.removeItem(KEYS.GALLERY);
    localStorage.removeItem(KEYS.OPPORTUNITIES);
    localStorage.removeItem(KEYS.MESSAGES);
    notifyChange();
  }
};
