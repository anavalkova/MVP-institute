import React from 'react';
import { Heart, BookOpen, ShieldCheck, Lightbulb, Baby } from 'lucide-react';
import BranchPage from '../components/BranchPage';

const CONFIG = {
  id: 'parenting',
  fullName: 'Modern Values in Parenting',
  icon: Heart,
  accentColor: '#C084FC',
  gradientFrom: '#C084FC',
  gradientTo: '#9333EA',
  glowColor: 'rgba(192,132,252,0.18)',

  headline: 'Raise Digital Natives\nwith Intention.',
  description:
    "AI is already in your children's classroom, their devices, and their creative worlds. This branch gives parents evidence-based guidance for setting healthy boundaries, building AI literacy early, and ensuring technology serves your family — not the other way around.",

  learningIntro:
    'This branch is for parents of children at any age. Resources are grounded in child development research and designed to be practical at home, not just theoretical.',

  learningAreas: [
    {
      icon: BookOpen,
      title: 'Digital Literacy',
      description:
        "Help your children understand how AI systems actually work — what they're trained on, why they make mistakes, and how to evaluate AI-generated content critically at any age.",
    },
    {
      icon: ShieldCheck,
      title: 'Healthy Boundaries',
      description:
        "Practical frameworks for screen time that don't require constant policing. Age-appropriate rules, family agreements, and how to adapt them as children grow.",
    },
    {
      icon: Lightbulb,
      title: 'AI as a Learning Tool',
      description:
        'Channel AI into genuine learning rather than bypassing it. How to use AI tutors, creative tools, and exploration assistants to complement — not replace — deep thinking.',
    },
    {
      icon: Baby,
      title: 'Safety & Privacy',
      description:
        "What every parent needs to know about children's data, AI platform terms, age restrictions, and how to evaluate new tools before bringing them into the home.",
    },
  ],

  subscribeTagline:
    'Parenting resources, new guides, and practical tips from the Mindful Visionary Parenting branch.',
};

export default function BranchParenting() {
  return <BranchPage config={CONFIG} />;
}
