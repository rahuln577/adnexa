export type DemoCategory = 'wedding' | 'birthday';

export interface DemoItem {
  id: string;
  title: string;
  category: DemoCategory;
  categoryLabel: string;
  url: string;
  tagline: string;
  description: string;
  highlights: string[];
  accentColor: string;
  deviceStyle: 'mobile' | 'editorial';
}

export interface FounderContact {
  id: string;
  name: string;
  role?: string;
  phone: string;
  whatsappNumber: string; // Digits only with country code, e.g. '919876543210'
  email?: string;
  bio?: string;
  initials: string;
}

export interface ServiceSuite {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  startingNote: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

/**
 * STUDIO CONFIGURATION
 * Replace placeholder values below with your actual studio name,
 * co-founder details, and social links.
 */
export const siteConfig = {
  studioName: 'ADnexa',
  studioMonogram: 'AD',
  studioTagline: 'Digital Invitations & Personal Portfolio Websites',
  locationNote: 'Creating custom digital invites and portfolios everywhere',
  copyrightYear: new Date().getFullYear(),
};

export const demoInvitations: DemoItem[] = [
  {
    id: 'heritage-mandap',
    title: 'Heritage Mandap',
    category: 'wedding',
    categoryLabel: 'Wedding',
    url: 'https://heritage-mandap.netlify.app/',
    tagline: 'Traditional Indian Wedding Style',
    description:
      'A classic Indian wedding invite with traditional mandap art, gold accents, countdown timer, and clear details for every wedding function.',
    highlights: ['All Wedding Functions', 'Traditional Look', 'Google Maps Location'],
    accentColor: '#C5A059',
    deviceStyle: 'mobile',
  },
  {
    id: 'nocturne-foil',
    title: 'Nocturne Foil',
    category: 'wedding',
    categoryLabel: 'Wedding',
    url: 'https://nocturne-foil.netlify.app/',
    tagline: 'Royal Wax-Seal Wedding Invite',
    description:
      'A grand, royal-style wedding invitation with a tap-to-open wax seal, smooth animations, and easy-to-read event details for guests.',
    highlights: ['Wax-Seal Opening', 'Royal Look', 'Kannada & English'],
    accentColor: '#DFC58D',
    deviceStyle: 'mobile',
  },
  {
    id: 'living-atlas',
    title: 'Living Atlas',
    category: 'wedding',
    categoryLabel: 'Wedding · Custom',
    url: 'https://living-atla.netlify.app/',
    tagline: 'Open-Book Wedding Card Style',
    description:
      'A unique book-style wedding invite sealed with a traditional wax stamp—opening smoothly to show your wedding dates, venues, and family details.',
    highlights: ['Book-Opening Style', 'Venue & Travel Guide', 'Kannada & English'],
    accentColor: '#B89B6A',
    deviceStyle: 'editorial',
  },
  {
    id: 'birthday-kingdom',
    title: 'Birthday Kingdom',
    category: 'birthday',
    categoryLabel: 'Birthday',
    url: 'https://birthday-kingdom.netlify.app',
    tagline: 'Cute Cartoon Birthday Theme',
    description:
      'A bright, joyful birthday invitation for kids with cute cartoon animations, birthday music, party timings, and venue directions.',
    highlights: ['Cute Animations', 'Birthday Music', 'Party Details & Map'],
    accentColor: '#D4A853',
    deviceStyle: 'mobile',
  },
  {
    id: 'birthday-space-king',
    title: 'Birthday Space King',
    category: 'birthday',
    categoryLabel: 'Birthday',
    url: 'https://birthday-space-king.netlify.app',
    tagline: 'Fun Space Adventure Theme',
    description:
      'An exciting space-themed birthday invite with rockets, stars, music, and fun animations that kids and parents will love opening.',
    highlights: ['Space Theme', 'Music & Animations', 'Easy WhatsApp Share'],
    accentColor: '#E0B96B',
    deviceStyle: 'mobile',
  },
];

export const services: ServiceSuite[] = [
  {
    id: 'wedding-suites',
    eyebrow: '01 / Weddings',
    title: 'Wedding Invitations',
    description:
      'Make your wedding invite truly memorable. Whether it is a traditional South Indian, North Indian, or modern celebration, we design a custom web invite that matches your family’s style.',
    features: [
      'Save-the-Date & Full Wedding Invites (Haldi, Mehendi, Muhurtham, Reception)',
      'Online RSVP & Guest Count Tracking',
      'Clear Event Timings, Dress Code & Schedule',
      'One-Tap Google Maps Venue Directions',
      'Custom Music, Photos & English + Regional Languages',
    ],
    startingNote: '100% custom-made for your wedding',
  },
  {
    id: 'birthday-experiences',
    eyebrow: '02 / Birthdays',
    title: 'Birthday Invitations',
    description:
      'From kids’ cartoon and space themes to milestone family birthdays, we create fun, interactive web invitations that get guests excited from the very first tap.',
    features: [
      'Custom Themes & Playful Animations for Kids and Adults',
      'Live Party Countdown & Save-to-Calendar',
      'Photo Gallery & Birthday Highlights',
      'Clear Venue Map, Timings & Party Info',
      'Easy to Share on WhatsApp & Opens Fast on Any Phone',
    ],
    startingNote: 'Made to look great on every phone',
  },
  {
    id: 'professional-portfolios',
    eyebrow: '03 / Professionals',
    title: 'Personal Portfolio & QR Card',
    description:
      'Build a strong impression with your own personal website. Ideal for advocates, doctors, engineers, or any professional—complete with a custom visiting card featuring a QR code that opens your portfolio.',
    features: [
      'Custom Personal Website for Advocates, Doctors, Engineers & All Professionals',
      'Visiting Card Design With a Direct QR Code to Your Website',
      'Highlight Your Experience, Qualifications, Services & Achievements',
      'One-Tap Call, WhatsApp, Email & Office Google Maps Link',
      'Clean, Fast & Mobile-Friendly Profile Anyone Can Scan and View',
    ],
    startingNote: 'Personal website + QR visiting card',
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Share Your Details',
    description:
      'Send us your event details or professional profile, photos, and style ideas on WhatsApp or call.',
  },
  {
    number: '02',
    title: 'We Design & Build',
    description:
      'We create your custom digital invitation or personal portfolio website (with a matching QR visiting card).',
  },
  {
    number: '03',
    title: 'Go Live & Share',
    description:
      'Get your ready-to-share website link—send your invite on WhatsApp or share your QR visiting card anywhere.',
  },
];

export const founders: FounderContact[] = [
  {
    id: 'founder-1',
    name: 'Sachinagouda S Patil',
    phone: '+91 84311 93050',
    whatsappNumber: '918431193050',
    initials: 'SP',
  },
  {
    id: 'founder-2',
    name: 'Rahul Vasudev',
    phone: '+91 98447 69899',
    whatsappNumber: '919844769899',
    email: 'rahulrahuln2001@gmail.com',
    initials: 'RV',
  },
];
