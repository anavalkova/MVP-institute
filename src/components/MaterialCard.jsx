import React, { useState } from 'react';
import { Play, FileText, BookOpen, LayoutGrid, Map, Clock, Lock, Star } from 'lucide-react';

export const TYPE_CONFIG = {
  video:    { icon: Play,       label: 'Video',    color: '#A855F7' },
  pdf:      { icon: FileText,   label: 'PDF',      color: '#8B5CF6' },
  article:  { icon: BookOpen,   label: 'Article',  color: '#C084FC' },
  template: { icon: LayoutGrid, label: 'Template', color: '#A78BFA' },
  guide:    { icon: Map,        label: 'Guide',    color: '#D8B4FE' },
};

export const BRANCH_TAG = {
  product:      { label: 'Product',      color: '#8A2BE2' },
  professional: { label: 'Professional', color: '#A855F7' },
  parenting:    { label: 'Parenting',    color: '#C084FC' },
};

// accentColor  – hover border/glow; matches the branch or defaults to purple
// showBranch   – show the branch tag on the thumbnail (hide on branch pages)
// showDescription – show the description text in the card body
export default function MaterialCard({
  item,
  accentColor = '#8A2BE2',
  showBranch = true,
  showDescription = false,
}) {
  const [hovered, setHovered] = useState(false);
  const isPremium = item.access === 'premium';
  const tc = TYPE_CONFIG[item.type] ?? TYPE_CONFIG.article;
  const TypeIcon = tc.icon;
  const bt = BRANCH_TAG[item.branch];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '16px',
        background: hovered ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.035)',
        border: `1px solid ${hovered ? `${accentColor}44` : 'rgba(255,255,255,0.07)'}`,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.28s ease',
        boxShadow: hovered ? `0 8px 40px rgba(138,43,226,0.14)` : '0 2px 16px rgba(0,0,0,0.25)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', height: '168px', background: item.thumbnail_gradient }}>
        {item.type === 'video' && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(255,255,255,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.25s',
              boxShadow: hovered ? '0 0 24px rgba(138,43,226,0.4)' : 'none',
            }}>
              <Play size={17} color="white" fill="white" />
            </div>
          </div>
        )}

        {/* Type badge — bottom-left */}
        <div style={{
          position: 'absolute', bottom: '12px', left: '12px',
          display: 'flex', alignItems: 'center', gap: '5px',
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)',
          border: `1px solid ${tc.color}44`,
          borderRadius: '100px', padding: '3px 10px',
          fontSize: '10.5px', fontWeight: 700, color: tc.color, letterSpacing: '0.4px',
        }}>
          <TypeIcon size={10} strokeWidth={2.5} />{tc.label}
        </div>

        {/* Branch tag — top-left (optional) */}
        {showBranch && bt && (
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
            border: `1px solid ${bt.color}44`,
            borderRadius: '100px', padding: '3px 10px',
            fontSize: '10.5px', fontWeight: 700, color: bt.color,
          }}>
            {bt.label}
          </div>
        )}

        {/* Access badge — top-right */}
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          display: 'flex', alignItems: 'center', gap: '4px',
          background: isPremium ? 'rgba(138,43,226,0.72)' : 'rgba(34,197,94,0.72)',
          backdropFilter: 'blur(8px)',
          borderRadius: '100px', padding: '3px 10px',
          fontSize: '10.5px', fontWeight: 700, color: 'white',
        }}>
          {isPremium ? <><Lock size={9} />Premium</> : <><Star size={9} fill="white" />Free</>}
        </div>
      </div>

      {/* Card body */}
      <div style={{ padding: '18px 20px 20px' }}>
        <h4 style={{
          fontSize: '14.5px', fontWeight: 700,
          lineHeight: 1.45, letterSpacing: '-0.2px',
          color: 'rgba(255,255,255,0.9)',
          marginBottom: showDescription ? '8px' : '12px',
          display: '-webkit-box',
          WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {item.title}
        </h4>

        {showDescription && (
          <p style={{
            fontSize: '12.5px', color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.6, marginBottom: '14px',
            display: '-webkit-box',
            WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {item.description}
          </p>
        )}

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.48)', fontWeight: 500 }}>
            {item.author}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'rgba(255,255,255,0.45)' }}>
            <Clock size={11} />{item.duration}
          </div>
        </div>
      </div>
    </div>
  );
}
