import { Project } from '../types';

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'nexus-analytics',
    title: 'Nexus Analytics Dashboard',
    description: 'A high-performance business intelligence dashboard displaying real-time financial metrics, user retention funnels, and predictive revenue analysis.',
    extendedDescription: 'Nexus Analytics is a fully optimized enterprise dashboard built for modern product teams. It features sub-second render times, rich custom D3 charts, drag-and-drop widget customization, and robust reporting exports. Built with a responsive mobile-first architecture to empower executives on the go.',
    category: 'web',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'D3.js', 'Recharts', 'Express'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://nexus-dashboard.example.com',
    githubUrl: 'https://github.com/shoriful-dev/nexus-analytics',
    featured: true,
    createdAt: '2026-03-15T08:00:00Z'
  },
  {
    id: 'aegis-cli',
    title: 'Aegis Developer CLI',
    description: 'A lightning-fast command-line assistant that auto-diagnoses build errors, reviews PRs locally, and generates boilerplate using locally loaded models.',
    extendedDescription: 'Aegis is a secure developer companion that integrates into shell systems (zsh/bash). It reads compiler logs asynchronously to pinpoint syntax failures, suggests targeted diff patches, and automates multi-step project scaffoldings using smart local context filters.',
    category: 'software',
    techStack: ['Node.js', 'TypeScript', 'Commander', 'Gemini API', 'Shell Scripting'],
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98aedd07871?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://npmjs.com/package/aegis-dev-cli',
    githubUrl: 'https://github.com/shoriful-dev/aegis-cli',
    featured: true,
    createdAt: '2026-05-10T12:00:00Z'
  },
  {
    id: 'pulsefit-mobile',
    title: 'PulseFit Workout Companion',
    description: 'A lightweight cross-platform health tracker application with offline-first storage, automated workout tracking, and elegant habit visualization charts.',
    extendedDescription: 'PulseFit is designed with performance in mind, achieving a consistent 60fps on both older iOS and Android devices. It integrates native device storage using SQLite, supports automated GPS run tracking, and visualizes monthly fitness consistency using animated SVG calendars.',
    category: 'mobile',
    techStack: ['React Native', 'Expo', 'TypeScript', 'SQLite', 'Tailwind CSS', 'NativeModules'],
    imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://apps.apple.com/us/app/pulsefit',
    githubUrl: 'https://github.com/shoriful-dev/pulsefit-app',
    featured: true,
    createdAt: '2026-01-20T10:30:00Z'
  },
  {
    id: 'vortex-chat',
    title: 'Vortex Secure Messenger',
    description: 'An end-to-end encrypted browser-based communication platform featuring low-latency audio/video rooms, rich file transfers, and self-destructing channels.',
    extendedDescription: 'Vortex leverages cutting-edge WebRTC protocols for secure peer-to-peer streaming, ensuring that neither audio/video nor file transfers ever hit a central storage unit. Features instant sync across open tabs, real-time presence indicators via WebSockets, and zero-knowledge message logs.',
    category: 'web',
    techStack: ['React', 'WebRTC', 'Socket.io', 'Tailwind CSS', 'Node.js', 'WebCrypto API'],
    imageUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80',
    demoUrl: 'https://vortex-chat.example.com',
    githubUrl: 'https://github.com/shoriful-dev/vortex-messenger',
    featured: false,
    createdAt: '2025-11-05T14:45:00Z'
  }
];
