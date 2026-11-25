import React from 'react';

function StarburstRaySvg({ color = '#1CE8D0', size = 64, className = '' }) {
  const rays = Array.from({ length: 24 }, (_, idx) => {
    const angle = (idx * 360) / 24;
    const innerR = idx % 2 === 0 ? 7 : 12;
    const outerR = idx % 2 === 0 ? 29 : 23;
    const strokeW = idx % 2 === 0 ? 2.1 : 1.2;
    const rad = (angle * Math.PI) / 180;
    const x1 = 32 + innerR * Math.cos(rad);
    const y1 = 32 + innerR * Math.sin(rad);
    const x2 = 32 + outerR * Math.cos(rad);
    const y2 = 32 + outerR * Math.sin(rad);
    return (
      <line
        key={idx}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth={strokeW}
        strokeLinecap="round"
        opacity={idx % 2 === 0 ? 0.95 : 0.72}
      />
    );
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {rays}
    </svg>
  );
}

export function BrandMark({ compact = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 8 : 10 }}>
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4px 10px 4px 6px'
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: -4,
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none'
          }}
        >
          <StarburstRaySvg color="#1CE8D0" size={compact ? 42 : 52} />
        </div>
        <div
          style={{
            position: 'absolute',
            right: -6,
            top: -4,
            pointerEvents: 'none'
          }}
        >
          <StarburstRaySvg color="#E845A6" size={compact ? 34 : 42} />
        </div>
        <span
          className="font-display"
          style={{
            position: 'relative',
            zIndex: 1,
            fontSize: compact ? '1.45rem' : '1.75rem',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.04em',
            lineHeight: 1,
            textShadow: '0 2px 12px rgba(24, 9, 54, 0.65)'
          }}
        >
          utsav
        </span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#1CE8D0'
          }}
        >
          Belagavi
        </span>
        {!compact && (
          <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.75)' }}>
            Events &amp; Festivals
          </span>
        )}
      </div>
    </div>
  );
}

export function HeroStarburstArt() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <div
        className="animate-burst"
        style={{
          position: 'absolute',
          right: '6%',
          top: '-10%',
          opacity: 0.42
        }}
      >
        <StarburstRaySvg color="#E845A6" size={320} />
      </div>
      <div
        className="animate-burst"
        style={{
          position: 'absolute',
          right: '24%',
          bottom: '-18%',
          opacity: 0.35,
          animationDelay: '-2.5s'
        }}
      >
        <StarburstRaySvg color="#1CE8D0" size={280} />
      </div>
    </div>
  );
}
