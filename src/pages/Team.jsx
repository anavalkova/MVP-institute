import React from 'react';
import { Users, Linkedin, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TEAM = [
  {
    name: 'Stefan Miteski',
    area: 'Product MVP',
    bio: 'Product strategist and entrepreneur with over a decade of experience building digital products. Brings sharp systems thinking and a hands-on founder mindset to everything we teach.',
    linkedin: 'https://de.linkedin.com/in/miteskistefan',
    photo: '/Stefan.jpg',
    initials: 'SM',
    gradient: 'linear-gradient(135deg, #8A2BE2, #5B0FA8)',
  },
  {
    name: 'Ralitsa Kusheva',
    area: 'Parenting MVP',
    bio: 'Expert at the crossroads of parenting and the AI generation. Helps families and educators raise children who are curious, resilient, and ready for a world we can barely predict.',
    linkedin: 'https://bg.linkedin.com/in/ralitsa-kusheva',
    photo: '/Ralitsa.png',
    initials: 'RK',
    gradient: 'linear-gradient(135deg, #A855F7, #7C3AED)',
  },
  {
    name: 'Elitsa Raynova',
    area: 'Professional MVP',
    bio: 'Career development practitioner focused on helping professionals build the skills that actually matter in the AI-augmented workplace — critical thinking, adaptability, and intentional growth.',
    linkedin: 'https://de.linkedin.com/in/elitsaraynova',
    photo: '/Elitsa.jpg',
    initials: 'ER',
    gradient: 'linear-gradient(135deg, #C084FC, #9333EA)',
  },
  {
    name: 'Ana Valkova',
    area: 'All Three MVPs',
    bio: 'Covers whatever needs to be covered — because apparently saying no is not in her skill set. Also the one who vibe-coded this app.',
    linkedin: 'https://de.linkedin.com/in/ana-valkova-28798b101',
    photo: '/Ana.jpg',
    initials: 'AV',
    gradient: 'linear-gradient(135deg, #DA70D6, #A855F7)',
  },
];

function TeamCard({ member }) {
  return (
    <div
      style={{
        borderRadius: '20px',
        border: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(255,255,255,0.03)',
        padding: '32px',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        textAlign: 'center',
        transition: 'all 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.border = '1px solid rgba(138,43,226,0.3)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.border = '1px solid rgba(255,255,255,0.08)';
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={{
        width: '88px', height: '88px', borderRadius: '50%',
        background: member.gradient,
        marginBottom: '20px',
        boxShadow: '0 4px 28px rgba(138,43,226,0.25)',
        flexShrink: 0,
        overflow: 'hidden',
      }}>
        <img
          src={member.photo}
          alt={member.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          onError={e => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement.style.display = 'flex';
            e.currentTarget.parentElement.style.alignItems = 'center';
            e.currentTarget.parentElement.style.justifyContent = 'center';
            e.currentTarget.parentElement.innerHTML = `<span style="font-size:22px;color:rgba(255,255,255,0.9);font-weight:700">${member.initials}</span>`;
          }}
        />
      </div>

      <h3 style={{
        fontSize: '17px', fontWeight: 800, letterSpacing: '-0.3px',
        color: 'rgba(255,255,255,0.9)', marginBottom: '6px',
      }}>
        {member.name}
      </h3>

      <span style={{
        display: 'inline-block',
        fontSize: '11px', fontWeight: 700, letterSpacing: '0.9px',
        textTransform: 'uppercase',
        color: '#C084FC',
        background: 'rgba(168,85,247,0.12)',
        border: '1px solid rgba(168,85,247,0.25)',
        borderRadius: '100px',
        padding: '3px 12px',
        marginBottom: '16px',
      }}>
        {member.area}
      </span>

      <p style={{
        fontSize: '13.5px', color: 'rgba(255,255,255,0.48)',
        lineHeight: 1.7, marginBottom: '24px', flexGrow: 1,
      }}>
        {member.bio}
      </p>

      <a
        href={member.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px', padding: '8px 16px',
          color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
          fontSize: '13px', fontWeight: 600,
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(138,43,226,0.15)';
          e.currentTarget.style.borderColor = 'rgba(138,43,226,0.35)';
          e.currentTarget.style.color = '#C084FC';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
          e.currentTarget.style.color = 'rgba(255,255,255,0.55)';
        }}
      >
        <Linkedin size={14} strokeWidth={2} /> LinkedIn
      </a>
    </div>
  );
}

export default function Team() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>

        <Link
          to="/"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
            fontSize: '13.5px', fontWeight: 500, marginBottom: '40px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          <ArrowLeft size={14} strokeWidth={2.5} /> Back to Home
        </Link>

        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            background: 'rgba(138,43,226,0.15)',
            border: '1px solid rgba(138,43,226,0.3)',
            borderRadius: '100px', padding: '6px 16px',
            fontSize: '11.5px', fontWeight: 700,
            color: '#C084FC', letterSpacing: '1px',
            textTransform: 'uppercase', marginBottom: '20px',
          }}>
            <Users size={12} strokeWidth={2.5} />
            The People Behind MVP Institute
          </div>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 900, lineHeight: 1.08,
            letterSpacing: '-2px',
            color: 'rgba(255,255,255,0.97)',
            marginBottom: '16px',
          }}>
            Meet the{' '}
            <span style={{
              background: 'linear-gradient(135deg, #A855F7 0%, #DA70D6 50%, #F472B6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Experts
            </span>
          </h1>
          <p style={{
            fontSize: '17px', color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.75, maxWidth: '520px', margin: '0 auto',
          }}>
            Practitioners who live and breathe their domains — so you get real expertise, not just theory.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {TEAM.map((member, i) => (
            <TeamCard key={i} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}
