import type {
  EventItem,
  PartnerItem,
  GalleryAlbum,
  OpportunityItem,
  ContactMessage,
  StatisticData,
  WebsiteSettings
} from '../types';

export const INITIAL_STATS: StatisticData = {
  activeMembers: 550,
  hackathonPartnerships: 10,
  eventReach: 500,
  conductedHackathons: 1,
};

export const INITIAL_SETTINGS: WebsiteSettings = {
  heroHeadline: "Building India's Next Generation of Tech Builders.",
  heroSubheadline: "TechTattva is a premier technology community connecting students, developers, builders, companies and opportunities through hackathons, internships, placements, collaborations and tech events.",
  aboutMission: "TechTattva is built by builders, for builders. We bridge the gap between academic learning and industry expectations through high-impact hackathons, hands-on collaborations, and direct career opportunity pipelines.",
  visionStatement: "To build India's leading technology community where every member gets access to opportunities, connections, and experiences that accelerate their engineering journey.",
  socialLinks: {
    linkedin: "https://linkedin.com/company/techtattva",
    instagram: "https://instagram.com/techtattva.community",
    discord: "https://discord.gg/techtattva",
    whatsapp: "https://chat.whatsapp.com/techtattva-community",
    github: "https://github.com/techtattva-org",
    twitter: "https://x.com/techtattva_tech"
  },
  contactEmail: "contact@techtattva.org",
  communityJoinUrl: "https://discord.gg/techtattva"
};

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: "evt-1",
    title: "TechTattva National Hackathon 2026",
    type: "conducted",
    category: "Hackathon",
    date: "May 15-17, 2026",
    location: "Hybrid (Bangalore & Online)",
    organizer: "TechTattva Community",
    shortDescription: "Our flagship 36-hour hackathon uniting 500+ builders across AI, Web3, FinTech, and Open Source innovation.",
    fullDescription: "TechTattva National Hackathon 2026 brought together developers, designers, and innovators from across India. Featuring track prizes in Generative AI, Distributed Systems, Web3, and Social Impact, participants received mentorship from top industry engineers, pitch reviews from venture capitalists, and direct internship access.",
    banner: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200",
    partnerOrganizations: ["CloudPlatform Inc", "DevEcosystem Network", "OpenSource Foundation"],
    participantCount: 520,
    registrationUrl: "https://techtattva.org/hackathon-2026",
    gallery: [
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
    ],
    status: "completed",
    isFeatured: true
  },
  {
    id: "evt-2",
    title: "AI Builder Summit & Workshop",
    type: "conducted",
    category: "Workshop",
    date: "July 22, 2026",
    location: "Online (Discord & YouTube Live)",
    organizer: "TechTattva Community",
    shortDescription: "Interactive deep-dive into LLM fine-tuning, RAG architectures, and deploying production AI agents.",
    fullDescription: "A hands-on technical workshop where 200+ members learned to build and deploy modern AI agents using Python, LangChain, and vector databases. Participants built real-world search engines and code assistants live during the session.",
    banner: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200",
    partnerOrganizations: ["AI Research Labs", "Developer Circle India"],
    participantCount: 240,
    registrationUrl: "https://techtattva.org/ai-summit",
    gallery: [
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800"
    ],
    status: "completed",
    isFeatured: true
  },
  {
    id: "evt-3",
    title: "Inter-College Code Sprint '26",
    type: "partner",
    category: "Hackathon",
    date: "September 10-12, 2026",
    location: "Online",
    organizer: "Apex Tech Institute (TechTattva Community Partner)",
    shortDescription: "TechTattva partnered with 10+ tech institutes to support India's largest student competitive sprint.",
    fullDescription: "As official community partners, TechTattva provides platform mentorship, evaluation rubrics, and community outreach for the annual Inter-College Code Sprint. Members compete for cash pools and fast-track placement interviews.",
    banner: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200",
    partnerOrganizations: ["TechTattva Community", "Apex Tech Institute"],
    participantCount: 650,
    registrationUrl: "https://codesprint26.org",
    gallery: [],
    status: "upcoming",
    isFeatured: true
  },
  {
    id: "evt-4",
    title: "Open Source Contribtober 2026",
    type: "conducted",
    category: "Meetup",
    date: "October 01-31, 2026",
    location: "Hybrid",
    organizer: "TechTattva Community",
    shortDescription: "Month-long open source sprint guiding developers through their first merged Pull Requests in top repos.",
    fullDescription: "Dedicated open-source sprint connecting beginner & intermediate developers with open source maintainers. Features weekly code reviews, Git masterclasses, and swag rewards for verified project contributors.",
    banner: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200",
    partnerOrganizations: ["OpenSource Collective"],
    participantCount: 300,
    registrationUrl: "https://techtattva.org/contribtober",
    gallery: [],
    status: "upcoming",
    isFeatured: false
  }
];

export const INITIAL_PARTNERS: PartnerItem[] = [
  {
    id: "part-1",
    name: "DevSphere Alliance",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "community",
    website: "https://devsphere.org",
    description: "Leading network of developer student clubs across South Asia.",
    status: "current",
    isFeatured: true,
    order: 1
  },
  {
    id: "part-2",
    name: "CloudScale Infra",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "company",
    website: "https://cloudscale.io",
    description: "High-performance developer cloud offering credits for hackathon projects.",
    status: "current",
    isFeatured: true,
    order: 2
  },
  {
    id: "part-3",
    name: "HackForge Platform",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "platform",
    website: "https://hackforge.dev",
    description: "Global hackathon hosting and project evaluation platform.",
    status: "current",
    isFeatured: true,
    order: 3
  },
  {
    id: "part-4",
    name: "VentureTech Capital",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "sponsor",
    website: "https://venturetech.vc",
    description: "Early-stage fund sponsoring student hackathon track prizes.",
    status: "current",
    isFeatured: true,
    order: 4
  },
  {
    id: "part-5",
    name: "CodeGuild India",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "community",
    website: "https://codeguild.in",
    description: "Student coding network across 15+ university engineering chapters.",
    status: "current",
    isFeatured: true,
    order: 5
  },
  {
    id: "part-6",
    name: "NextGen AI Labs",
    logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200",
    category: "company",
    website: "https://nextgenai.tech",
    description: "Applied research lab hiring interns through TechTattva hackathons.",
    status: "current",
    isFeatured: true,
    order: 6
  }
];

export const INITIAL_GALLERY: GalleryAlbum[] = [
  {
    id: "alb-1",
    title: "TechTattva National Hackathon 2026",
    eventDate: "May 2026",
    category: "Hackathon",
    coverImage: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    description: "Moments from our flagship 36-hour national hackathon featuring 500+ participants, intense coding sprints, mentor office hours, and grand winner awards.",
    photos: [
      {
        id: "p-1",
        url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200",
        caption: "Opening ceremony & keynotes at TechTattva Hackathon"
      },
      {
        id: "p-2",
        url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200",
        caption: "Teams collaborating late into the night during the 36-hour sprint"
      },
      {
        id: "p-3",
        url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200",
        caption: "Mentorship session with senior backend architects"
      },
      {
        id: "p-4",
        url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
        caption: "Final pitch presentation before jury panel"
      }
    ],
    isFeatured: true
  },
  {
    id: "alb-2",
    title: "Community Meetup & Code Jam",
    eventDate: "March 2026",
    category: "Meetup",
    coverImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
    description: "In-person networking meetup bringing local developers, student leaders, and startup founders together.",
    photos: [
      {
        id: "p-5",
        url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200",
        caption: "Lightning talks on full-stack architecture"
      },
      {
        id: "p-6",
        url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&q=80&w=1200",
        caption: "Networking session over coffee and swag distribution"
      }
    ],
    isFeatured: true
  },
  {
    id: "alb-3",
    title: "AI Workshop & Project Demos",
    eventDate: "January 2026",
    category: "Workshop",
    coverImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800",
    description: "Hands-on building session covering generative AI agents, modern vector search, and API deployment.",
    photos: [
      {
        id: "p-7",
        url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=1200",
        caption: "Live coding demonstration on building RAG pipelines"
      }
    ],
    isFeatured: false
  }
];

export const INITIAL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-1",
    title: "Frontend Engineer Intern (React / TypeScript)",
    organization: "CloudScale Infra (TechTattva Partner)",
    category: "internship",
    description: "Join CloudScale's core UI team to build developer dashboard controls, real-time analytics graphs, and sleek design systems.",
    requirements: ["Proficiency in React & TypeScript", "Familiarity with Tailwind CSS & REST/GraphQL", "Strong interest in UI design systems"],
    deadline: "August 30, 2026",
    externalUrl: "https://techtattva.org/apply/cloudscale-frontend",
    status: "active",
    location: "Remote / Bangalore",
    stipendOrReward: "₹25,000 - ₹35,000 / month",
    isFeatured: true
  },
  {
    id: "opp-2",
    title: "Junior Backend Developer Placement Pipeline",
    organization: "DevSphere Partner Network",
    category: "placement",
    description: "Exclusive recruitment drive for TechTattva community members for entry-level backend software development roles.",
    requirements: ["Strong fundamentals in Data Structures & Algorithms", "Experience in Node.js, Go, or Python", "Understanding of PostgreSQL & Redis"],
    deadline: "September 15, 2026",
    externalUrl: "https://techtattva.org/apply/devsphere-backend",
    status: "active",
    location: "Hybrid (Bangalore / Pune)",
    stipendOrReward: "₹8 - ₹12 LPA CTC",
    isFeatured: true
  },
  {
    id: "opp-3",
    title: "Inter-College Code Sprint '26 Participation Track",
    organization: "Apex Tech Institute & TechTattva",
    category: "hackathon",
    description: "Compete for total prize pool of ₹1,50,000 and direct internship opportunities with partner tech startups.",
    requirements: ["Teams of 2 to 4 members", "Open to all enrolled engineering and science students"],
    deadline: "September 08, 2026",
    externalUrl: "https://codesprint26.org/register",
    status: "active",
    location: "Online",
    stipendOrReward: "₹1.5 Lakh Cash Prize Pool + Fast-Track Interviews",
    isFeatured: true
  },
  {
    id: "opp-4",
    title: "Open Source TechTattva Core Ecosystem Contributor",
    organization: "TechTattva Community",
    category: "collaboration",
    description: "Contribute to TechTattva's open-source projects, build community tools, and earn verified developer badges.",
    requirements: ["Basic Git knowledge", "Enthusiasm for open source community building"],
    deadline: "Rolling Basis",
    externalUrl: "https://github.com/techtattva-org",
    status: "active",
    location: "Remote",
    stipendOrReward: "Swag Box + Mentorship + Verified Contributor Badge",
    isFeatured: false
  }
];

export const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: "msg-1",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "+91 98765 43210",
    organization: "CodeNation Club",
    subject: "hackathon",
    message: "Greetings TechTattva team! We are hosting our annual state-level hackathon next month and would love to onboard TechTattva as our official Community Partner.",
    createdAt: "2026-08-01T10:30:00Z",
    status: "unread"
  },
  {
    id: "msg-2",
    name: "Priya Patel",
    email: "priya@nexusstartups.io",
    organization: "Nexus Startups",
    subject: "company",
    message: "We are actively looking to hire 3 intern developers for our venture-backed AI startup. Would love to share opening details with the TechTattva community.",
    createdAt: "2026-07-28T14:15:00Z",
    status: "read"
  }
];
