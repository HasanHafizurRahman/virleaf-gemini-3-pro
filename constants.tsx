import React from 'react';
import { Code, Cpu, Globe, Leaf, Smartphone, Zap } from 'lucide-react';
import { Project, Service } from './types';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    title: "Eco-System Architecture",
    description: "Scalable, sustainable cloud infrastructure designed to grow organically with your business needs.",
    icon: <Globe className="w-8 h-8 text-brand" />,
    colSpan: 2,
  },
  {
    title: "Biomimetic UI/UX",
    description: "Interfaces that feel alive, utilizing natural motion and intuitive patterns.",
    icon: <Leaf className="w-8 h-8 text-brand" />,
    colSpan: 1,
  },
  {
    title: "Hybrid Mobile Dev",
    description: "Cross-pollinated codebases for iOS and Android.",
    icon: <Smartphone className="w-8 h-8 text-brand" />,
    colSpan: 1,
  },
  {
    title: "Evolutionary AI",
    description: "Machine learning models that adapt and optimize over time.",
    icon: <Cpu className="w-8 h-8 text-brand" />,
    colSpan: 2,
  },
  {
    title: "Rapid Prototyping",
    description: "From seed to sprout in weeks, not months.",
    icon: <Zap className="w-8 h-8 text-brand" />,
    colSpan: 3,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Verdant Flow",
    category: "FinTech",
    description: "A carbon-credit trading platform visualizing data as a living forest.",
    image: "https://picsum.photos/800/600?random=1"
  },
  {
    id: 2,
    title: "Orbital Health",
    category: "MedTech",
    description: "AI-driven diagnostics interface with 3D organ mapping.",
    image: "https://picsum.photos/800/600?random=2"
  },
  {
    id: 3,
    title: "Nexus Logistics",
    category: "Supply Chain",
    description: "Biomimetic routing algorithms for global shipping fleets.",
    image: "https://picsum.photos/800/600?random=3"
  },
];

export const TECH_STACK = [
  "React", "Three.js", "Next.js", "Node.js", "Python", "AWS", "Docker", "TypeScript", "WebGL", "GraphQL", "Tailwind"
];
