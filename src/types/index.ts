export type EventStatus = 'upcoming' | 'ongoing' | 'completed';
export type EventType = 'conducted' | 'partner';

export interface EventItem {
  id: string;
  title: string;
  type: EventType;
  category: string;
  date: string;
  location: string;
  organizer: string;
  shortDescription: string;
  fullDescription: string;
  banner: string;
  partnerOrganizations: string[];
  participantCount: number;
  registrationUrl: string;
  gallery: string[];
  status: EventStatus;
  isFeatured: boolean;
}

export type PartnerCategory = 'community' | 'company' | 'platform' | 'sponsor';
export type PartnerStatus = 'current' | 'past';

export interface PartnerItem {
  id: string;
  name: string;
  logo: string;
  category: PartnerCategory;
  website: string;
  description: string;
  status: PartnerStatus;
  isFeatured: boolean;
  order: number;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
}

export interface GalleryAlbum {
  id: string;
  title: string;
  eventDate: string;
  category: string;
  coverImage: string;
  description: string;
  photos: GalleryPhoto[];
  isFeatured: boolean;
}

export type OpportunityCategory = 'internship' | 'placement' | 'hackathon' | 'event' | 'collaboration';
export type OpportunityStatus = 'active' | 'closed';

export interface OpportunityItem {
  id: string;
  title: string;
  organization: string;
  category: OpportunityCategory;
  description: string;
  requirements: string[];
  deadline: string;
  externalUrl: string;
  status: OpportunityStatus;
  location: string;
  stipendOrReward?: string;
  isFeatured: boolean;
}

export type ContactSubject = 'community' | 'company' | 'hackathon' | 'sponsorship' | 'general';
export type MessageStatus = 'unread' | 'read' | 'replied';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  subject: ContactSubject;
  message: string;
  createdAt: string;
  status: MessageStatus;
}

export interface StatisticData {
  activeMembers: number;
  hackathonPartnerships: number;
  eventReach: number;
  conductedHackathons: number;
}

export interface WebsiteSettings {
  heroHeadline: string;
  heroSubheadline: string;
  aboutMission: string;
  visionStatement: string;
  socialLinks: {
    linkedin: string;
    instagram: string;
    discord: string;
    whatsapp: string;
    github: string;
    twitter: string;
  };
  contactEmail: string;
  communityJoinUrl: string;
}
