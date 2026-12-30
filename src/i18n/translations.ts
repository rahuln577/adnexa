export type Language = 'en' | 'kn';

export interface Translations {
  nav: {
    subtitle: string;
    home: string;
    showcase: string;
    services: string;
    contact: string;
    bookNow: string;
  };
  hero: {
    badge: string;
    headline: string;
    highlightWords: string[];
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trust1: string;
    trust2: string;
    trust3: string;
  };
  showcase: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    tabAll: string;
    tabWeddings: string;
    tabBirthdays: string;
    livePreview: string;
    openNewTab: string;
    mobile: string;
    desktop: string;
    quickPeekTitle: string;
    nocturneNote: string;
    demos: Record<
      string,
      {
        title: string;
        categoryLabel: string;
        tagline: string;
        description: string;
        highlights: string[];
      }
    >;
  };
  services: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    bookNow: string;
    items: Record<
      string,
      {
        eyebrow: string;
        title: string;
        description: string;
        features: string[];
        startingNote: string;
      }
    >;
    processEyebrow: string;
    processTitlePrefix: string;
    processTitleAccent: string;
    processSubtitle: string;
    steps: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    call: string;
    email: string;
    whatsapp: string;
    whatsappGreeting: (name: string) => string;
    emailSubject: string;
    founderNames: Record<string, string>;
  };
  footer: {
    tagline: string;
    description: string;
    quickLinks: string;
    startProject: string;
    talkToUs: string;
    locationNote: string;
    rights: string;
    madeWithCare: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      subtitle: 'Invites & Portfolio Websites',
      home: 'Home',
      showcase: 'Showcase',
      services: 'Services',
      contact: 'Contact',
      bookNow: 'Book Now',
    },
    hero: {
      badge: 'Digital Invitations & Personal Portfolio Websites',
      headline: 'Beautiful Digital Invites & Personal Websites, Made for You',
      highlightWords: ['invites', 'websites'],
      subheadline:
        'We design custom wedding and birthday website invitations, plus personal portfolio websites with QR visiting cards for doctors, advocates, engineers, and all professionals.',
      primaryCta: 'View Live Demos',
      secondaryCta: 'Contact Us',
      trust1: '100% Custom Made',
      trust2: 'Works Great on Mobile',
      trust3: 'WhatsApp & QR Ready',
    },
    showcase: {
      eyebrow: 'Our Work',
      titlePrefix: 'Live Demo',
      titleAccent: 'Showcase',
      subtitle:
        'See our real digital invitations in action. Tap Live Preview on any card below to try it yourself—and reach out for a custom invite or personal portfolio website.',
      tabAll: 'All',
      tabWeddings: 'Weddings',
      tabBirthdays: 'Birthdays',
      livePreview: 'Live Preview',
      openNewTab: 'Open New Tab',
      mobile: 'Mobile',
      desktop: 'Desktop',
      quickPeekTitle: 'Quick Interactive Peek',
      nocturneNote: 'Tap Open New Tab above to view the full invitation with animations and music.',
      demos: {
        'heritage-mandap': {
          title: 'Heritage Mandap',
          categoryLabel: 'Wedding',
          tagline: 'Traditional Indian Wedding Style',
          description:
            'A classic Indian wedding invite with traditional mandap art, gold accents, countdown timer, and clear details for every wedding function.',
          highlights: ['All Wedding Functions', 'Traditional Look', 'Google Maps Location'],
        },
        'nocturne-foil': {
          title: 'Nocturne Foil',
          categoryLabel: 'Wedding',
          tagline: 'Royal Wax-Seal Wedding Invite',
          description:
            'A grand, royal-style wedding invitation with a tap-to-open wax seal, smooth animations, and easy-to-read event details for guests.',
          highlights: ['Wax-Seal Opening', 'Royal Look', 'Kannada & English'],
        },
        'living-atlas': {
          title: 'Living Atlas',
          categoryLabel: 'Wedding · Custom',
          tagline: 'Open-Book Wedding Card Style',
          description:
            'A unique book-style wedding invite sealed with a traditional wax stamp—opening smoothly to show your wedding dates, venues, and family details.',
          highlights: ['Book-Opening Style', 'Venue & Travel Guide', 'Kannada & English'],
        },
        'birthday-kingdom': {
          title: 'Birthday Kingdom',
          categoryLabel: 'Birthday',
          tagline: 'Cute Cartoon Birthday Theme',
          description:
            'A bright, joyful birthday invitation for kids with cute cartoon animations, birthday music, party timings, and venue directions.',
          highlights: ['Cute Animations', 'Birthday Music', 'Party Details & Map'],
        },
        'birthday-space-king': {
          title: 'Birthday Space King',
          categoryLabel: 'Birthday',
          tagline: 'Fun Space Adventure Theme',
          description:
            'An exciting space-themed birthday invite with rockets, stars, music, and fun animations that kids and parents will love opening.',
          highlights: ['Space Theme', 'Music & Animations', 'Easy WhatsApp Share'],
        },
      },
    },
    services: {
      eyebrow: 'What We Offer',
      titlePrefix: 'Custom Websites,',
      titleAccent: 'Made Just for You',
      subtitle:
        'Whether it is a grand family wedding, a fun birthday party, or a personal portfolio website with a QR visiting card, every project is designed fresh for you.',
      bookNow: 'Book Now',
      items: {
        'wedding-suites': {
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
        'birthday-experiences': {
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
        'professional-portfolios': {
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
      },
      processEyebrow: 'How It Works',
      processTitlePrefix: '3 Simple Steps to',
      processTitleAccent: 'Go Live',
      processSubtitle:
        'A simple, easy process—from sharing your details to launching your digital invite or personal portfolio website.',
      steps: [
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
      ],
    },
    contact: {
      eyebrow: 'Contact Us',
      titlePrefix: 'Let’s Create',
      titleAccent: 'Yours Today',
      subtitle:
        'Call, email, or message either of us on WhatsApp to discuss your wedding invite, birthday invite, or personal portfolio website with a QR visiting card.',
      call: 'Call',
      email: 'Email',
      whatsapp: 'WhatsApp',
      whatsappGreeting: (name) =>
        `Hello ${name}, I would like to inquire about a custom digital invitation or personal portfolio website!`,
      emailSubject: 'Website Inquiry — ADnexa',
      founderNames: {
        'founder-1': 'Sachinagouda S Patil',
        'founder-2': 'Rahul Vasudev',
      },
    },
    footer: {
      tagline: 'Digital Invitations & Personal Portfolio Websites',
      description:
        'Custom wedding & birthday web invites, plus personal portfolio websites with QR visiting cards for professionals.',
      quickLinks: 'Quick Links',
      startProject: 'Start Your Project',
      talkToUs: 'Talk to Us Today',
      locationNote: 'Creating custom digital invites and portfolios everywhere',
      rights: 'All rights reserved.',
      madeWithCare: 'Made With Care',
    },
  },

  kn: {
    nav: {
      subtitle: 'ಡಿಜಿಟಲ್ ಆಹ್ವಾನಗಳು ಮತ್ತು ವೆಬ್‌ಸೈಟ್‌ಗಳು',
      home: 'ಮುಖಪುಟ',
      showcase: 'ಡೆಮೋಗಳು',
      services: 'ಸೇವೆಗಳು',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      bookNow: 'ಬುಕ್ ಮಾಡಿ',
    },
    hero: {
      badge: 'ಡಿಜಿಟಲ್ ಆಹ್ವಾನ ಪತ್ರಿಕೆಗಳು ಮತ್ತು ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು',
      headline: 'ಸುಂದರ ಡಿಜಿಟಲ್ ಆಹ್ವಾನಗಳು ಮತ್ತು ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು, ನಿಮಗಾಗಿ ವಿಶೇಷವಾಗಿ',
      highlightWords: ['ಆಹ್ವಾನಗಳು', 'ವೆಬ್‌ಸೈಟ್‌ಗಳು,'],
      subheadline:
        'ಮದುವೆ ಮತ್ತು ಹುಟ್ಟುಹಬ್ಬದ ಕಸ್ಟಮ್ ವೆಬ್ ಆಹ್ವಾನ ಪತ್ರಿಕೆಗಳು, ಹಾಗೂ ವೈದ್ಯರು, ವಕೀಲರು, ಎಂಜಿನಿಯರ್‌ಗಳು ಮತ್ತು ಎಲ್ಲಾ ವೃತ್ತಿಪರರಿಗಾಗಿ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಸಹಿತ ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ನಾವು ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ.',
      primaryCta: 'ಲೈವ್ ಡೆಮೋ ನೋಡಿ',
      secondaryCta: 'ಸಂಪರ್ಕಿಸಿ',
      trust1: '100% ಕಸ್ಟಮ್ ವಿನ್ಯಾಸ',
      trust2: 'ಎಲ್ಲಾ ಫೋನ್‌ಗಳಲ್ಲಿ ಸುಲಭ',
      trust3: 'ವಾಟ್ಸಾಪ್ ಮತ್ತು QR ಸಿದ್ಧ',
    },
    showcase: {
      eyebrow: 'ನಮ್ಮ ಕೆಲಸಗಳು',
      titlePrefix: 'ಲೈವ್ ಡೆಮೋ',
      titleAccent: 'ಪ್ರದರ್ಶನ',
      subtitle:
        'ನಮ್ಮ ನೈಜ ಡಿಜಿಟಲ್ ಆಹ್ವಾನಗಳನ್ನು ನೋಡಿ. ಕೆಳಗಿನ ಯಾವುದೇ ಕಾರ್ಡ್‌ನಲ್ಲಿ "ಲೈವ್ ಪ್ರಿವ್ಯೂ" ಒತ್ತಿ ಪೂರ್ಣ ಆಹ್ವಾನವನ್ನು ಅನುಭವಿಸಿ.',
      tabAll: 'ಎಲ್ಲಾ',
      tabWeddings: 'ಮದುವೆ',
      tabBirthdays: 'ಹುಟ್ಟುಹಬ್ಬ',
      livePreview: 'ಲೈವ್ ಪ್ರಿವ್ಯೂ',
      openNewTab: 'ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ',
      mobile: 'ಮೊಬೈಲ್',
      desktop: 'ಡೆಸ್ಕ್‌ಟಾಪ್',
      quickPeekTitle: 'ತ್ವರಿತ ಪ್ರಿವ್ಯೂ',
      nocturneNote: 'ಅನಿಮೇಷನ್ ಮತ್ತು ಸಂಗೀತದೊಂದಿಗೆ ಪೂರ್ಣ ಆಹ್ವಾನವನ್ನು ನೋಡಲು ಮೇಲಿನ "ಹೊಸ ಟ್ಯಾಬ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ" ಒತ್ತಿರಿ.',
      demos: {
        'heritage-mandap': {
          title: 'Heritage Mandap',
          categoryLabel: 'ಮದುವೆ',
          tagline: 'ಸಾಂಪ್ರದಾಯಿಕ ಭಾರತೀಯ ಮದುವೆ ಶೈಲಿ',
          description:
            'ಸಾಂಪ್ರದಾಯಿಕ ಮಂಟಪದ ವಿನ್ಯಾಸ, ಚಿನ್ನದ ಬಣ್ಣದ ಅಲಂಕಾರ, ಕೌಂಟ್‌ಡೌನ್ ಮತ್ತು ಎಲ್ಲಾ ಶುಭ ಕಾರ್ಯಗಳ ಸ್ಪಷ್ಟ ವಿವರಗಳನ್ನು ಹೊಂದಿರುವ ಮದುವೆ ಆಹ್ವಾನ.',
          highlights: ['ಎಲ್ಲಾ ಮದುವೆ ಕಾರ್ಯಕ್ರಮಗಳು', 'ಸಾಂಪ್ರದಾಯಿಕ ಶೈಲಿ', 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಲಿಂಕ್'],
        },
        'nocturne-foil': {
          title: 'Nocturne Foil',
          categoryLabel: 'ಮದುವೆ',
          tagline: 'ರಾಯಲ್ ವ್ಯಾಕ್ಸ್-ಸೀಲ್ ಮದುವೆ ಆಹ್ವಾನ',
          description:
            'ಟ್ಯಾಪ್ ಮಾಡಿದಾಗ ತೆರೆಯುವ ಕುಂಕುಮ ವ್ಯಾಕ್ಸ್ ಸೀಲ್, ಸುಂದರ ಅನಿಮೇಷನ್ ಮತ್ತು ಅತಿಥಿಗಳಿಗೆ ಸುಲಭವಾಗಿ ಓದಬಹುದಾದ ಮದುವೆ ವಿವರಗಳು.',
          highlights: ['ವ್ಯಾಕ್ಸ್-ಸೀಲ್ ಓಪನಿಂಗ್', 'ರಾಯಲ್ ಲುಕ್', 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್'],
        },
        'living-atlas': {
          title: 'Living Atlas',
          categoryLabel: 'ಮದುವೆ · ವಿಶೇಷ',
          tagline: 'ಪುಸ್ತಕದ ಶೈಲಿಯ ಲಗ್ನ ಪತ್ರಿಕೆ',
          description:
            'ಪುಸ್ತಕದಂತೆ ತೆರೆಯುವ ವಿಶಿಷ್ಟ ಲಗ್ನ ಪತ್ರಿಕೆ—ನಿಮ್ಮ ಮದುವೆಯ ದಿನಾಂಕ, ಸ್ಥಳ ಮತ್ತು ಕುಟುಂಬದ ವಿವರಗಳನ್ನು ಅಂದವಾಗಿ ತೋರಿಸುತ್ತದೆ.',
          highlights: ['ಬುಕ್-ಓಪನಿಂಗ್ ಶೈಲಿ', 'ಸ್ಥಳ ಮತ್ತು ಮಾರ್ಗದರ್ಶಿ', 'ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್'],
        },
        'birthday-kingdom': {
          title: 'Birthday Kingdom',
          categoryLabel: 'ಹುಟ್ಟುಹಬ್ಬ',
          tagline: 'ಮಕ್ಕಳ ಕಾರ್ಟೂನ್ ಹುಟ್ಟುಹಬ್ಬದ ಥೀಮ್',
          description:
            'ಮಕ್ಕಳಿಗಾಗಿ ಮುದ್ದಾದ ಕಾರ್ಟೂನ್ ಅನಿಮೇಷನ್, ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ, ಪಾರ್ಟಿ ಸಮಯ ಮತ್ತು ಸ್ಥಳದ ವಿವರಗಳನ್ನು ಹೊಂದಿರುವ ವರ್ಣರಂಜಿತ ಆಹ್ವಾನ.',
          highlights: ['ಮುದ್ದಾದ ಅನಿಮೇಷನ್', 'ಹುಟ್ಟುಹಬ್ಬದ ಸಂಗೀತ', 'ಪಾರ್ಟಿ ವಿವರ ಮತ್ತು ಮ್ಯಾಪ್'],
        },
        'birthday-space-king': {
          title: 'Birthday Space King',
          categoryLabel: 'ಹುಟ್ಟುಹಬ್ಬ',
          tagline: 'ಬಾಹ್ಯಾಕಾಶ ಥೀಮ್ ಹುಟ್ಟುಹಬ್ಬದ ಪಾರ್ಟಿ',
          description:
            'ರಾಕೆಟ್, ನಕ್ಷತ್ರಗಳು, ಸಂಗೀತ ಮತ್ತು ಮಜವಾದ ಅನಿಮೇಷನ್‌ಗಳೊಂದಿಗೆ ಮಕ್ಕಳು ಮತ್ತು ಪೋಷಕರಿಗೆ ಇಷ್ಟವಾಗುವ ಬಾಹ್ಯಾಕಾಶ ಥೀಮ್ ಆಹ್ವಾನ.',
          highlights: ['ಸ್ಪೇಸ್ ಥೀಮ್', 'ಸಂಗೀತ ಮತ್ತು ಅನಿಮೇಷನ್', 'ಸುಲಭ ವಾಟ್ಸಾಪ್ ಶೇರ್'],
        },
      },
    },
    services: {
      eyebrow: 'ನಮ್ಮ ಸೇವೆಗಳು',
      titlePrefix: 'ನಿಮಗಾಗಿ ವಿಶೇಷವಾಗಿ',
      titleAccent: 'ತಯಾರಿಸಿದ ವೆಬ್‌ಸೈಟ್‌ಗಳು',
      subtitle:
        'ಅದು ಭವ್ಯ ಕುಟುಂಬದ ಮದುವೆಯಾಗಿರಲಿ, ಸಂತೋಷದ ಹುಟ್ಟುಹಬ್ಬದ ಪಾರ್ಟಿಯಾಗಿರಲಿ ಅಥವಾ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಸಹಿತ ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ಆಗಿರಲಿ—ಪ್ರತಿಯೊಂದನ್ನೂ ನಿಮಗಾಗಿ ಹೊಸದಾಗಿ ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ.',
      bookNow: 'ಬುಕ್ ಮಾಡಿ',
      items: {
        'wedding-suites': {
          eyebrow: '01 / ಮದುವೆಗಳು',
          title: 'ಮದುವೆ ಆಹ್ವಾನ ಪತ್ರಿಕೆಗಳು',
          description:
            'ನಿಮ್ಮ ಮದುವೆಯ ಆಹ್ವಾನವನ್ನು ಸ್ಮರಣೀಯವಾಗಿಸಿ. ಸಾಂಪ್ರದಾಯಿಕ ದಕ್ಷಿಣ ಭಾರತೀಯ, ಉತ್ತರ ಭಾರತೀಯ ಅಥವಾ ಆಧುನಿಕ ಶೈಲಿಯಲ್ಲಿ ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ತಕ್ಕಂತೆ ಕಸ್ಟಮ್ ವೆಬ್ ಆಹ್ವಾನವನ್ನು ಮಾಡಿಕೊಡುತ್ತೇವೆ.',
          features: [
            'ಸೇವ್-ದಿ-ಡೇಟ್ ಮತ್ತು ಪೂರ್ಣ ಮದುವೆ ಆಹ್ವಾನ (ಅರಿಶಿನ, ಮೆಹಂದಿ, ಮುಹೂರ್ತ, ರಿಸೆಪ್ಷನ್)',
            'ಆನ್‌ಲೈನ್ RSVP ಮತ್ತು ಅತಿಥಿಗಳ ಮಾಹಿತಿ',
            'ಕಾರ್ಯಕ್ರಮದ ಸಮಯ, ದಿನಾಂಕ ಮತ್ತು ಸ್ಪಷ್ಟ ವೇಳಾಪಟ್ಟಿ',
            'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಸ್ಥಳದ ದಾರಿ',
            'ಕಸ್ಟಮ್ ಸಂಗೀತ, ಫೋಟೋಗಳು ಹಾಗೂ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆ',
          ],
          startingNote: 'ನಿಮ್ಮ ಮದುವೆಗಾಗಿ 100% ಕಸ್ಟಮ್ ವಿನ್ಯಾಸ',
        },
        'birthday-experiences': {
          eyebrow: '02 / ಹುಟ್ಟುಹಬ್ಬಗಳು',
          title: 'ಹುಟ್ಟುಹಬ್ಬದ ಆಹ್ವಾನ ಪತ್ರಿಕೆಗಳು',
          description:
            'ಮಕ್ಕಳ ಕಾರ್ಟೂನ್ ಮತ್ತು ಸ್ಪೇಸ್ ಥೀಮ್‌ಗಳಿಂದ ಹಿಡಿದು ಕುಟುಂಬದ ವಿಶೇಷ ಹುಟ್ಟುಹಬ್ಬಗಳವರೆಗೆ, ಮೊದಲ ನೋಟದಲ್ಲೇ ಸಂತೋಷ ನೀಡುವ ಆಕರ್ಷಕ ವೆಬ್ ಆಹ್ವಾನಗಳನ್ನು ನಾವು ತಯಾರಿಸುತ್ತೇವೆ.',
          features: [
            'ಮಕ್ಕಳು ಮತ್ತು ದೊಡ್ಡವರಿಗಾಗಿ ಕಸ್ಟಮ್ ಥೀಮ್ ಮತ್ತು ಅನಿಮೇಷನ್',
            'ಲೈವ್ ಪಾರ್ಟಿ ಕೌಂಟ್‌ಡೌನ್ ಮತ್ತು ಕ್ಯಾಲೆಂಡರ್ ಸೇವ್',
            'ಫೋಟೋ ಗ್ಯಾಲರಿ ಮತ್ತು ವಿಶೇಷ ನೆನಪುಗಳು',
            'ಪಾರ್ಟಿ ಸ್ಥಳದ ಮ್ಯಾಪ್, ಸಮಯ ಮತ್ತು ವಿವರಗಳು',
            'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸುಲಭ ಶೇರ್ ಮತ್ತು ಎಲ್ಲಾ ಫೋನ್‌ಗಳಲ್ಲಿ ವೇಗವಾಗಿ ತೆರೆಯುತ್ತದೆ',
          ],
          startingNote: 'ಪ್ರತಿ ಫೋನ್‌ನಲ್ಲಿ ಅಂದವಾಗಿ ಕಾಣುತ್ತದೆ',
        },
        'professional-portfolios': {
          eyebrow: '03 / ವೃತ್ತಿಪರರು',
          title: 'ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ & QR ಕಾರ್ಡ್',
          description:
            'ನಿಮ್ಮದೇ ಆದ ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್‌ನೊಂದಿಗೆ ಉತ್ತಮ ಪ್ರಭಾವ ಬೀರಿ. ವಕೀಲರು, ವೈದ್ಯರು, ಎಂಜಿನಿಯರ್‌ಗಳು ಅಥವಾ ಯಾವುದೇ ವೃತ್ತಿಪರರಿಗೆ ಸೂಕ್ತ—ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್ ತೆರೆಯುವ QR ಕೋಡ್ ಸಹಿತ ಕಸ್ಟಮ್ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಕೂಡ ನೀಡುತ್ತೇವೆ.',
          features: [
            'ವಕೀಲರು, ವೈದ್ಯರು, ಎಂಜಿನಿಯರ್‌ಗಳು ಮತ್ತು ಎಲ್ಲಾ ವೃತ್ತಿಪರರಿಗಾಗಿ ಕಸ್ಟಮ್ ವೆಬ್‌ಸೈಟ್',
            'ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ಗೆ ನೇರ QR ಕೋಡ್ ಇರುವ ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ವಿನ್ಯಾಸ',
            'ನಿಮ್ಮ ಅನುಭವ, ವಿದ್ಯಾರ್ಹತೆ, ಸೇವೆಗಳು ಮತ್ತು ಸಾಧನೆಗಳ ಪ್ರದರ್ಶನ',
            'ಒಂದೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಕರೆ, ವಾಟ್ಸಾಪ್, ಇಮೇಲ್ ಮತ್ತು ಆಫೀಸ್ ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್',
            'ಯಾರು ಬೇಕಾದರೂ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ನೋಡಬಹುದಾದ ವೇಗವಾದ ಮೊಬೈಲ್ ಪ್ರೊಫೈಲ್',
          ],
          startingNote: 'ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್ + QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್',
        },
      },
      processEyebrow: 'ಕೆಲಸದ ವಿಧಾನ',
      processTitlePrefix: 'ಲೈವ್ ಮಾಡಲು',
      processTitleAccent: '3 ಸರಳ ಹಂತಗಳು',
      processSubtitle:
        'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕಳುಹಿಸುವುದರಿಂದ ಹಿಡಿದು ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಆಹ್ವಾನ ಅಥವಾ ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್ ಪಡೆಯುವವರೆಗೆ ಅತ್ಯಂತ ಸುಲಭ ಪ್ರಕ್ರಿಯೆ.',
      steps: [
        {
          number: '01',
          title: 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಿ',
          description:
            'ನಿಮ್ಮ ಕಾರ್ಯಕ್ರಮದ ವಿವರ ಅಥವಾ ವೃತ್ತಿಪರ ಮಾಹಿತಿ, ಫೋಟೋಗಳು ಮತ್ತು ನಿಮ್ಮ ಇಷ್ಟದ ಶೈಲಿಯನ್ನು ವಾಟ್ಸಾಪ್ ಅಥವಾ ಕರೆ ಮೂಲಕ ತಿಳಿಸಿ.',
        },
        {
          number: '02',
          title: 'ನಾವು ವಿನ್ಯಾಸ ಮಾಡುತ್ತೇವೆ',
          description:
            'ನಿಮ್ಮ ಕಸ್ಟಮ್ ಡಿಜಿಟಲ್ ಆಹ್ವಾನ ಅಥವಾ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಸಹಿತ ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವೆಬ್‌ಸೈಟ್ ಅನ್ನು ನಾವು ತಯಾರಿಸುತ್ತೇವೆ.',
        },
        {
          number: '03',
          title: 'ಲೈವ್ ಮಾಡಿ ಹಂಚಿಕೊಳ್ಳಿ',
          description:
            'ನಿಮ್ಮ ಸಿದ್ಧವಾದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಪಡೆಯಿರಿ—ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಆಹ್ವಾನ ಕಳುಹಿಸಿ ಅಥವಾ ನಿಮ್ಮ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಹಂಚಿಕೊಳ್ಳಿ.',
        },
      ],
    },
    contact: {
      eyebrow: 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
      titlePrefix: 'ಇಂದೇ ನಿಮ್ಮದನ್ನು',
      titleAccent: 'ತಯಾರಿಸಿಕೊಳ್ಳಿ',
      subtitle:
        'ಮದುವೆ ಆಹ್ವಾನ, ಹುಟ್ಟುಹಬ್ಬದ ಆಹ್ವಾನ ಅಥವಾ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಸಹಿತ ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವೆಬ್‌ಸೈಟ್ ಬಗ್ಗೆ ಚರ್ಚಿಸಲು ನಮಗೆ ಕರೆ, ಇಮೇಲ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.',
      call: 'ಕರೆ ಮಾಡಿ',
      email: 'ಇಮೇಲ್',
      whatsapp: 'ವಾಟ್ಸಾಪ್',
      whatsappGreeting: (name) =>
        `ನಮಸ್ಕಾರ ${name}, ಕಸ್ಟಮ್ ಡಿಜಿಟಲ್ ಆಹ್ವಾನ ಅಥವಾ ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವೆಬ್‌ಸೈಟ್ ಬಗ್ಗೆ ಮಾಹಿತಿ ಬೇಕಾಗಿದೆ!`,
      emailSubject: 'ವೆಬ್‌ಸೈಟ್ ವಿಚಾರಣೆ — ADnexa',
      founderNames: {
        'founder-1': 'ಸಚಿನಗೌಡ ಎಸ್. ಪಾಟೀಲ್',
        'founder-2': 'ರಾಹುಲ್ ವಾಸುದೇವ್',
      },
    },
    footer: {
      tagline: 'ಡಿಜಿಟಲ್ ಆಹ್ವಾನಗಳು ಮತ್ತು ಪರ್ಸನಲ್ ಪೋರ್ಟ್‌ಫೋಲಿಯೊ ವೆಬ್‌ಸೈಟ್‌ಗಳು',
      description:
        'ಕಸ್ಟಮ್ ಮದುವೆ ಮತ್ತು ಹುಟ್ಟುಹಬ್ಬದ ವೆಬ್ ಆಹ್ವಾನಗಳು, ಹಾಗೂ ವೃತ್ತಿಪರರಿಗಾಗಿ QR ವಿಸಿಟಿಂಗ್ ಕಾರ್ಡ್ ಸಹಿತ ಪರ್ಸನಲ್ ವೆಬ್‌ಸೈಟ್‌ಗಳು.',
      quickLinks: 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
      startProject: 'ನಿಮ್ಮ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರಾರಂಭಿಸಿ',
      talkToUs: 'ಇಂದೇ ನಮ್ಮೊಂದಿಗೆ ಮಾತನಾಡಿ',
      locationNote: 'ಎಲ್ಲೆಡೆ ಕಸ್ಟಮ್ ಡಿಜಿಟಲ್ ಆಹ್ವಾನಗಳು ಮತ್ತು ಪೋರ್ಟ್‌ಫೋಲಿಯೊಗಳನ್ನು ತಯಾರಿಸುತ್ತಿದ್ದೇವೆ',
      rights: 'ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
      madeWithCare: 'ಪ್ರೀತಿಯಿಂದ ತಯಾರಿಸಲಾಗಿದೆ',
    },
  },
};
