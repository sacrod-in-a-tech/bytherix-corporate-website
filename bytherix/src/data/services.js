import {
  Code2,
  Smartphone,
  Gamepad2,
  ShieldCheck,
  Brain,
  LineChart,
} from "lucide-react";

export const SERVICES = [
  {
    id: "web-development",
    icon: Code2,
    image: "/services/web-development.jpg",
    title: "Web Development",
    description:
      "We build responsive, fast and modern websites tailored to your business needs.",
    price: "$123",
    accent:
      "text-violet-400 bg-violet-500/15 ring-violet-400/30",
  },
  {
    id: "app-development",
    icon: Smartphone,
    image: "/services/app-development.jpg",
    title: "App Development",
    description:
      "We create powerful and user-friendly mobile apps for Android and iOS.",
    price: "$123",
    accent:
      "text-sky-400 bg-sky-500/15 ring-sky-400/30",
  },
  {
    id: "game-development",
    icon: Gamepad2,
    image: "/services/game-development.jpg",
    title: "Game Development",
    description:
      "We design and develop engaging games across all platforms.",
    price: "$123",
    accent:
      "text-red-400 bg-red-500/15 ring-red-400/30",
  },
  {
    id: "cyber-security",
    icon: ShieldCheck,
    image: "/services/cyber-security.jpg",
    title: "Cyber Security",
    description:
      "We protect your systems and data with advanced security solutions and audits.",
    price: "$123",
    accent:
      "text-emerald-400 bg-emerald-500/15 ring-emerald-400/30",
  },
  {
    id: "ai-ml-solutions",
    icon: Brain,
    image: "/services/ai-ml.jpg",
    title: "AI / ML Solutions",
    description:
      "We build intelligent solutions using AI & ML to automate and grow your business.",
    price: "$123",
    accent:
      "text-fuchsia-400 bg-fuchsia-500/15 ring-fuchsia-400/30",
  },
  {
    id: "ml-model-development",
    icon: LineChart,
    image: "/services/ml-model-development.jpg",
    title: "ML Model Development",
    description:
      "We develop custom machine learning models that solve real-world problems.",
    price: "$123",
    accent:
      "text-teal-400 bg-teal-500/15 ring-teal-400/30",
  },
];