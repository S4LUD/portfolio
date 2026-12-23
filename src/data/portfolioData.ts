import quantumNexusDemo1 from '../assets/quantum-nexus/demo_image_1.jpg'
import quantumNexusDemo2 from '../assets/quantum-nexus/demo_image_2.jpg'
import quantumNexusDemo3 from '../assets/quantum-nexus/demo_image_3.jpg'
import quantumNexusDemo4 from '../assets/quantum-nexus/demo_image_4.jpg'
import quantumNexusDemo5 from '../assets/quantum-nexus/demo_image_5.jpg'
import quantumNexusDemo6 from '../assets/quantum-nexus/demo_image_6.jpg'
import macroHokDemo1 from '../assets/macrohok/demo_image_1.png'
import sulitBanner from '../assets/sulit-o-budol/banner.jpg'
import sulitDiscover from '../assets/sulit-o-budol/screen_1_discover.jpg'
import sulitVerdict from '../assets/sulit-o-budol/screen_2_verdict.jpg'
import sulitMap from '../assets/sulit-o-budol/screen_3_map.jpg'
import sulitBarkada from '../assets/sulit-o-budol/screen_4_barkada.jpg'
import sulitNavigation from '../assets/sulit-o-budol/screen_5_navigation.jpg'
import sulitOwnerStudio from '../assets/sulit-o-budol/screen_6_owner_studio.jpg'
import crewzaLogo from '../assets/crewza-logo.png'

export const heroStats = [
  '8+ projects delivered across mobile, web, and automation.',
  'Philippine food-trip discovery, healthcare platforms, payment integrations, and game systems.',
  'From React Native to Zapier — built to ship, every time.',
]

export const contactDetails = {
  email: 'your-email@example.com',
  emailSubject: 'Portfolio Inquiry',
  emailBody:
    "Hi Lance,%0D%0A%0D%0AI'd love to connect about your automation and software work.%0D%0A%0D%0AThanks,",
}

export const projectFilters = ['All', 'Automation', 'Web', 'Mobile', 'Backend']

export const projects = [
  {
    id: 'sulit-o-budol',
    featured: true,
    type: 'Mobile',
    types: ['Mobile', 'Backend'],
    engagement: 'Personal · Production',
    title: 'Sulit o Budol',
    sidePanel: 'snapshot',
    snapshotCaption: 'Feature banner & 6 app screens',
    snapshotDescription:
      'Discover food spots & hangouts nationwide, check 3-tap Sulit/Budol verdicts, plan Barkada trips with GC voting, navigate turn-by-turn, and manage stores in Owner Studio.',
    summary:
      'A live Google Play Philippine discovery app for finding where to eat and checking honest Sulit, Sakto, and Budol verdicts across food spots, cafes, resorts, and hangouts, pairing an Expo React Native client with a self-hosted 100% Rust (Axum) backend.',
    challenge:
      'Diners and travelers across the Philippines needed one fast, independent app to find places to eat and verify viral spots free from paid hype, combining nationwide map search, TikTok/FB/IG/YouTube link checking, group voting, and live business updates on lean self-hosted infrastructure.',
    solution:
      'Built an Expo React Native app with MapLibre Native clustering, a dedicated full-screen search and viral link checker, 3-tap verdicts with camera/gallery photos, Barkada Budget Plans with zero-install GC voting and WebSocket Swipe rooms, live Lakad Convoy tracking, Car/Moto/Bike/Walk turn-by-turn navigation, Scout XP rewards (free 1-Day Foodie+ passes), and verified Owner Studio with direct diner chat, backed by a Rust Axum + SQLite FTS5 API with an in-memory spatial index, RevenueCat subscriptions (7-day free trial), and Cloudflare Tunnel delivery.',
    outcome:
      'Live in production on Google Play (Android) and sulitobudol.cloud across Luzon, Visayas, and Mindanao, featuring an Owner Trust Firewall that keeps community scores 100% independent, real-time owner wait pings, server-rendered shareable verdict and poll cards, and low-latency nationwide exploration.',
    snapshotImages: [
      sulitBanner,
      sulitDiscover,
      sulitVerdict,
      sulitMap,
      sulitBarkada,
      sulitNavigation,
      sulitOwnerStudio,
    ],
    stack: [
      'React Native',
      'Expo',
      'Expo Router',
      'MapLibre',
      'Rust',
      'Axum',
      'SQLite',
      'WebSockets',
      'RevenueCat',
      'Cloudflare',
      'TypeScript',
    ],
    githubUrl: undefined,
    demoUrl: undefined,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.sulitobudol.app',
    externalUrl: 'https://sulitobudol.cloud',
  },
  {
    id: 'crewza',
    featured: true,
    type: 'Mobile',
    types: ['Mobile', 'Web', 'Backend'],
    engagement: 'Personal',
    title: 'Crewza',
    sidePanel: 'client-note',
    clientNote: 'A full-stack construction marketplace platform currently in active development.',
    summary:
      'A construction marketplace and business operations platform with Expo React Native mobile app for builders and trades, a React/Vite web admin, and a Bun/Hono backend with Supabase.',
    challenge:
      'The platform needed to span mobile field workflows for builders/trades, a web admin portal with Builder CRM, and a scalable backend — all with subscriptions, messaging, quotes, schedules, and realtime sync.',
    solution:
      'Built with Expo Router 4 + React Native for mobile, React/Vite/Ant Design for web, and Bun/Hono/Supabase for the backend. Features include subscriptions, in-app messaging, scheduling, onboarding flows, and Firebase Cloud Messaging for notifications.',
    outcome:
      'Delivered a three-surface platform with production-ready mobile app, admin web portal, and API server. Integrates Supabase Auth, Postgres, Realtime, Storage, RevenueCat subscriptions, and PostHog analytics.',
    stack: ['React Native', 'Expo', 'Expo Router', 'React', 'Vite', 'Bun', 'Hono', 'Supabase', 'TypeScript', 'Ant Design'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'medical-avenue-core',
    featured: false,
    type: 'Web',
    engagement: 'Corporate Experience',
    title: 'Medical Avenue Core',
    sidePanel: 'client-note',
    clientNote: 'Built under NDA for a healthcare client. Full case study available on request.',
    summary:
      'A healthcare web platform built to support secure account flows, structured operations, and production-ready admin experiences.',
    challenge:
      'The product needed to support a wide operational surface area across secure access, content administration, structured records, and day-to-day web reliability.',
    solution:
      'Built the platform with Next.js, Prisma, Supabase, and modular admin tooling, backed by structured data models and maintainable delivery workflows.',
    outcome:
      'Delivered a stronger web foundation for healthcare operations, with clearer internal tooling and a more scalable application architecture.',
    stack: ['Next.js', 'Prisma', 'Supabase', 'Tailwind CSS', 'TypeScript'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'quantum-nexus',
    featured: true,
    type: 'Mobile',
    engagement: 'Personal',
    title: 'Quantum Nexus',
    sidePanel: 'snapshot',
    snapshotCaption: '6 gameplay and UI screens',
    snapshotDescription: 'Gameplay, UI flow, and in-app screens from Quantum Nexus.',
    summary:
      'A mobile-first strategy game built with React Native and Expo, centered on custom gameplay systems, AI turns, and multiplayer-ready architecture.',
    challenge:
      'The project needed to bring together game systems design, polished mobile UX, and scalable architecture in one cohesive mobile experience.',
    solution:
      'Built the game with Expo Router, TypeScript, custom gameplay logic, AI turn handling, internationalization, and a dedicated server foundation for realtime support.',
    outcome:
      'Delivered a structured game experience with reusable UI systems, scalable game logic, and backend-ready realtime foundations.',
    snapshotImages: [
      quantumNexusDemo1,
      quantumNexusDemo2,
      quantumNexusDemo3,
      quantumNexusDemo4,
      quantumNexusDemo5,
      quantumNexusDemo6,
    ],
    stack: ['React Native', 'Expo', 'Expo Router', 'TypeScript', 'Socket.IO'],
    githubUrl: undefined,
    demoUrl: undefined,
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.miruza.quantumnexus&hl=en',
  },
  {
    id: 'medical-avenue',
    featured: false,
    type: 'Mobile',
    engagement: 'Corporate Experience',
    title: 'Medical Avenue',
    sidePanel: 'client-note',
    clientNote: 'Built under NDA for a healthcare client. Full case study available on request.',
    summary:
      'A healthcare mobile product built with React Native and Expo, combining patient-facing flows, native integrations, and production-ready mobile infrastructure.',
    challenge:
      'The app needed to support real healthcare interactions while staying reliable across secure access, notifications, file handling, and device-specific mobile behavior.',
    solution:
      'Built the app with Expo Router, React Native, Supabase, Firebase services, native auth integrations, and a modular screen architecture for scalable feature delivery.',
    outcome:
      'Delivered a stronger mobile product foundation with secure access flows, native capabilities, and backend-connected patient experience workflows.',
    stack: ['React Native', 'Expo', 'Expo Router', 'Supabase', 'Firebase'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'ghl-xendit-backend-v2',
    featured: false,
    type: 'Automation',
    types: ['Automation', 'Backend'],
    engagement: 'Freelance',
    title: 'Custom GHL Payment Method',
    sidePanel: 'client-note',
    clientNote: 'Built under NDA for a client.',
    summary:
      'A backend integration system connecting GoHighLevel and Xendit for OAuth, payments, webhooks, and branded checkout flows.',
    challenge:
      'The system needed to handle tenant-aware payment configuration, webhook reliability, OAuth flows, and operational visibility across multiple moving parts.',
    solution:
      'Built the backend with Bun, Express, Supabase, and a dedicated frontend workspace, with encrypted credential handling, durable outbox dispatch, health checks, and payment lifecycle routing.',
    outcome:
      'Delivered a stronger integration foundation for payment operations, subscription event delivery, and embedded checkout experiences.',
    stack: ['Bun', 'Express', 'Supabase', 'GoHighLevel', 'Xendit'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'zapier-intake-routing-system',
    featured: false,
    type: 'Automation',
    engagement: 'Personal',
    title: 'Lead Intake & Routing Automation',
    sidePanel: 'workflow',
    summary:
      'A Zapier-based intake workflow connecting Google Forms, Airtable, Slack, and Gmail through validation, branching logic, and automated record handling.',
    challenge:
      'The intake process needed to reduce manual review, avoid inconsistent record handling, and route submissions reliably across multiple follow-up outcomes.',
    solution:
      'Built a multi-step automation using filters, formatter steps, custom JavaScript, Airtable lookups and updates, and path-based branching to control routing and notifications.',
    outcome:
      'Delivered a cleaner intake pipeline with more reliable data handling, conditional routing, internal alerts, and automated email follow-up.',
    stack: ['Zapier', 'Google Forms', 'Airtable', 'Slack', 'Gmail', 'JavaScript'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
  {
    id: 'macrohok',
    featured: false,
    type: 'Automation',
    engagement: 'Personal',
    title: 'MacroHok',
    externalUrl: 'https://sourceforge.net/projects/macrohok/',
    sidePanel: 'snapshot',
    summary:
      'A Python desktop automation utility for configurable mouse, keyboard, and scroll workflows, with hotkeys, presets, live logging, and packaged Windows releases.',
    challenge:
      'I wanted a more complete desktop automation tool than one-off scripts could offer, with reusable workflows, controlled execution, and a UI that made macro setup easier to manage.',
    solution:
      'Built a Python app with a Tkinter GUI, global hotkeys, preset storage, action editing, execution controls, logging, and release packaging for Windows distribution.',
    outcome:
      'Delivered a reusable desktop automation utility with configurable macro behavior, saved presets, structured execution flow, and production-style packaging and test coverage.',
    snapshotImages: [macroHokDemo1],
    stack: ['Python', 'Tkinter', 'Pynput', 'PyDirectInput', 'PyGetWindow', 'PyInstaller'],
    githubUrl: undefined,
    demoUrl: undefined,
  },
]
