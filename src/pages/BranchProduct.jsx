import React from 'react';
import { Cpu, Zap, Target, Layers, Repeat } from 'lucide-react';
import BranchPage from '../components/BranchPage';

const CONFIG = {
  id: 'product',
  fullName: 'Minimum Viable Product',
  icon: Cpu,
  accentColor: '#8A2BE2',
  gradientFrom: '#8A2BE2',
  gradientTo: '#5B0FA8',
  glowColor: 'rgba(138,43,226,0.22)',

  headline: "The Builder's Playbook\nfor the AI Era.",
  description:
    'Learn to go from idea to launched product in record time. This branch covers AI-powered prototyping, product strategy, rapid iteration, and the tools that let small teams punch above their weight.',

  learningIntro:
    'This branch is for anyone who builds — from solo founders to PMs at scale-ups. Every resource is designed to be immediately actionable.',

  learningAreas: [
    {
      icon: Zap,
      title: 'AI-Powered Prototyping',
      description:
        'Use AI to compress weeks of build time into days. Cover prompting, code generation, design systems, and working with no-code tools alongside custom engineering.',
    },
    {
      icon: Target,
      title: 'Product Strategy',
      description:
        "Define your value proposition, understand who you're building for, and make ruthless prioritisation decisions — all informed by AI-driven research and synthesis.",
    },
    {
      icon: Layers,
      title: 'Scaling with Automation',
      description:
        'Build self-sustaining growth loops. Learn which operational workflows to hand to AI agents first, and how to scale without proportionally scaling your team.',
    },
    {
      icon: Repeat,
      title: 'The Shipping Mindset',
      description:
        'Ship small, learn fast, iterate hard. Frameworks for maintaining momentum, running lightweight experiments, and turning feedback into product decisions.',
    },
  ],

  subscribeTagline:
    'Get new frameworks, toolkits, and video releases delivered to your inbox as soon as they drop.',
};

export default function BranchProduct() {
  return <BranchPage config={CONFIG} />;
}
