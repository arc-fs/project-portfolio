// Content for the Projects section: `teaser` shows in the gallery, the rest in each project's details modal.
export type Image = { src: string; alt: string; width: number; height: number }

// Features are only those confirmed in the Basilience app source or its screenshots.
export const basilience = {
  name: 'Basilience',
  kind: 'Team capstone project, 3 members',
  teaser: 'A fogponic growing system for basil, with an Android app to monitor it.',
  summary:
    "A fogponic growing system for basil. The device mists the plants' roots and tracks the growing conditions, and an Android app lets growers follow it from their phone.",
  features: [
    'Monitors pH, EC, air and water temperature, humidity, and water level',
    'Fogging reports for each cultivation cycle',
    'Device claiming through a token code',
    'Push-notification alerts',
    'Farm personnel management',
  ],
  role: "Planning the system's workflows with my team, talking through technical approaches, reviewing implementations, and building rough AI-assisted prototypes to share ideas.",
  stack: [
    { group: 'App', items: ['Android (Java, XML)', 'Android Studio'] },
    {
      group: 'Cloud',
      items: [
        'Node.js',
        'Firebase Cloud Functions',
        'Firebase Realtime Database',
        'Cloud Firestore',
        'Firebase Authentication',
        'Firebase Cloud Messaging',
      ],
    },
    { group: 'Device', items: ['ESP32', 'C++', 'Arduino IDE', 'SIM800L GSM module'] },
  ],
  image: {
    src: '/images/basilience-device-cutaway.jpg',
    alt: 'Cutaway illustration of the Basilience device: basil plants under grow lights on top, a fog chamber around the roots, and below it the reservoir, nutrient pumps, ESP32 board, GSM module and power supply.',
    width: 1600,
    height: 1440,
  },
  screens: [
    {
      src: '/images/basilience-dashboard.png',
      alt: 'App dashboard with links to parameters monitoring, the user guide and cycle details.',
      width: 205,
      height: 436,
    },
    {
      src: '/images/basilience-parameters.png',
      alt: 'Parameters monitoring screen showing pH, EC, air temperature, humidity, water temperature and water level.',
      width: 391,
      height: 842,
    },
    {
      src: '/images/basilience-devices.png',
      alt: 'Device management screen where a grower enters a device token code to claim a device.',
      width: 213,
      height: 439,
    },
  ] satisfies Image[],
}

export const caglo = {
  name: 'CagLo',
  kind: 'Personal project, in progress',
  teaser: 'An evolving space for the things I build and the ideas behind them.',
  summary:
    'Built with curiosity. Designed with intention. Always learning.',
  role: 'Creative direction, design decisions, content, and AI-assisted development.',
  stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  // A still of the hero; recapture when the hero changes.
  image: {
    src: '/images/caglo-hero.jpg',
    alt: "The CagLo opening screen: the CagL wordmark completed by a silver coin bearing Angelo's portrait.",
    width: 1280,
    height: 800,
  },
  link:{ label: 'Source on GitHub', href: 'https://github.com/arc-fs/project-portfolio' },
}
