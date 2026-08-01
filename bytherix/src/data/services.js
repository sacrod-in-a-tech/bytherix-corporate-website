import { Code2, Smartphone, Gamepad2, ShieldCheck, Brain, LineChart } from 'lucide-react';

/**
 * Services shown in "What We Provide". Each `accent` pairs a text color
 * with a matching translucent icon-badge background, rotating through
 * the brand's secondary palette the way the reference does per-card.
 */
export const SERVICES = [
  {
    id: 'web-development',
    icon: Code2,
    title: 'Web Development',
    description: 'We build responsive, fast and modern websites tailored to your business needs.',
    price: '$123',
    accent: 'text-violet-400 bg-violet-500/10 ring-violet-400/25',
  },
  {
    id: 'app-development',
    icon: Smartphone,
    title: 'App Development',
    description: 'We create powerful and user-friendly mobile apps for Android and iOS.',
    price: '$123',
    accent: 'text-sky-400 bg-sky-500/10 ring-sky-400/25',
  },
  {
    id: 'game-development',
    icon: Gamepad2,
    title: 'Game Development',
    description: 'We design and develop engaging games across all platforms.',
    price: '$123',
    accent: 'text-brand-red-400 bg-brand-red-500/10 ring-brand-red-400/25',
  },
  {
    id: 'cyber-security',
    icon: ShieldCheck,
    title: 'Cyber Security',
    description: 'We protect your systems and data with advanced security solutions and audits.',
    price: '$123',
    accent: 'text-brand-teal-400 bg-brand-teal-500/10 ring-brand-teal-400/25',
  },
  {
    id: 'ai-ml-solutions',
    icon: Brain,
    title: 'AI / ML Solutions',
    description: 'We build intelligent solutions using AI & ML to automate and grow your business.',
    price: '$123',
    accent: 'text-fuchsia-400 bg-fuchsia-500/10 ring-fuchsia-400/25',
  },
  {
    id: 'ml-model-development',
    icon: LineChart,
    title: 'ML Model Development',
    description: 'We develop custom machine learning models that solve real-world problems.',
    price: '$123',
    accent: 'text-emerald-400 bg-emerald-500/10 ring-emerald-400/25',
  },
];
