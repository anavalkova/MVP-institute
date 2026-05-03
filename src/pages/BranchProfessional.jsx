import React from 'react';
import { BrainCircuit, Sparkles, TrendingUp, Users, Shield } from 'lucide-react';
import BranchPage from '../components/BranchPage';

const CONFIG = {
  id: 'professional',
  fullName: 'Most Versatile Practitioner',
  icon: BrainCircuit,
  accentColor: '#A855F7',
  gradientFrom: '#A855F7',
  gradientTo: '#7C3AED',
  glowColor: 'rgba(168,85,247,0.2)',

  headline: 'Reinvent Your Role.\nLead the Transition.',
  description:
    'The product and strategy landscape is being rewritten by AI. This branch helps PMs, strategists, and knowledge workers build the skills, positioning, and perspective they need to lead — not just survive — the shift.',

  learningIntro:
    'This branch is for ambitious professionals who want to stay ahead of change. The content combines strategy, career craft, and hands-on AI skill-building.',

  learningAreas: [
    {
      icon: Sparkles,
      title: 'AI Literacy for Leaders',
      description:
        'Understand what large language models, agents, and automation tools actually do — clearly enough to make strategic decisions, communicate with engineers, and call out AI hype.',
    },
    {
      icon: TrendingUp,
      title: 'Career Positioning',
      description:
        'Build a professional profile that reads as relevant in an AI-transformed market. How to signal fluency on LinkedIn, in interviews, and in the work you ship.',
    },
    {
      icon: BrainCircuit,
      title: 'Strategic Thinking',
      description:
        'Frameworks for long-term decision-making when the playbook keeps changing. How to think in second-order effects, scenario-plan with AI, and stay deliberately ahead.',
    },
    {
      icon: Shield,
      title: 'The Human Edge',
      description:
        'Double down on what AI cannot replicate: creative judgment, stakeholder trust, ethical reasoning, and the ability to ask better questions than the tools can answer.',
    },
  ],

  subscribeTagline:
    'Career insights, frameworks, and new resources from the Professional branch delivered directly to you.',
};

export default function BranchProfessional() {
  return <BranchPage config={CONFIG} />;
}
