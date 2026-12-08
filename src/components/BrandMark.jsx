import React, { useState } from 'react';
import { FireworkCanvas } from './FireworkCanvas';

const HERO_BURSTS = [
  {
    id: 'hero-cyan-main',
    variant: 'cyan',
    size: 290,
    opacity: 0.62,
    duration: '3.6s',
    delay: '0s',
    pos: { right: '20%', bottom: '-10%' }
  },
  {
    id: 'hero-magenta-main',
    variant: 'magenta',
    size: 270,
    opacity: 0.58,
    duration: '3.9s',
    delay: '-0.85s',
    pos: { right: '5%', top: '-8%' }
  },
  {
    id: 'hero-cyan-right',
    variant: 'cyan',
    size: 185,
    opacity: 0.42,
    duration: '4.4s',
    delay: '-2.1s',
    pos: { right: '-2%', bottom: '18%' }
  }
];

function seededUnit(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function buildZetaRays(variant) {
  const isCyan = variant === 'cyan';
  const count = isCyan ? 28 : 34;

  return Array.from({ length: count }, (_, idx) => {
    const jitter = (seededUnit(idx + (isCyan ? 11 : 97)) - 0.5) * (isCyan ? 4.5 : 3.2);
    const angle = (idx * 360) / count + jitter;
    const rad = (angle * Math.PI) / 180;

    // Rhythmic organic variation: long outer spikes, mid rays, and crisp inner spokes
    const tierRoll = seededUnit(idx * 3 + (isCyan ? 5 : 41));
    const innerR = isCyan
      ? 6 + seededUnit(idx * 7 + 3) * 6
      : 7 + seededUnit(idx * 7 + 19) * 7;

    let outerR;
    if (tierRoll > 0.62) {
      outerR = 44 + seededUnit(idx * 5 + 1) * 4; // Long primary rays
    } else if (tierRoll > 0.25) {
      outerR = 32 + seededUnit(idx * 5 + 2) * 8; // Medium rays
    } else {
      outerR = 20 + seededUnit(idx * 5 + 4) * 7; // Short inner accent rays
    }

    const strokeW = isCyan
      ? tierRoll > 0.55
        ? 2.95
        : 2.25
      : tierRoll > 0.6
        ? 1.35
        : 1.05;

    const color = isCyan
      ? idx % 3 === 0
        ? '#14B8A6'
        : '#00E5FF'
      : idx % 3 === 0
        ? '#D946EF'
        : '#E845A6';

    const x1 = 50 + innerR * Math.cos(rad);
    const y1 = 50 + innerR * Math.sin(rad);
    const x2 = 50 + outerR * Math.cos(rad);
    const y2 = 50 + outerR * Math.sin(rad);

    return { idx, strokeW, color, x1, y1, x2, y2 };
  });
}

const CYAN_RAYS = buildZetaRays('cyan');
const MAGENTA_RAYS = buildZetaRays('magenta');

function StarburstRaySvg({ variant = 'cyan', size = 64, className = '', mode = 'burst' }) {
  const rays = variant === 'magenta' ? MAGENTA_RAYS : CYAN_RAYS;
  const isBurst = mode === 'burst';
  const isBrand = mode === 'brand';
  const coreColor = variant === 'magenta' ? '#E845A6' : '#00E5FF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Flash ring at burst center */}
      <circle
        className={isBrand ? 'brand-burst-core' : 'firework-core'}
        cx="50"
        cy="50"
        r={variant === 'magenta' ? 5.5 : 7}
        fill={coreColor}
        opacity="0.65"
      />
      <circle
        className={isBrand ? 'brand-burst-core' : 'firework-core'}
        cx="50"
        cy="50"
        r="3"
        fill="#FFFFFF"
      />

      {/* Subtle anchor glow on BrandMark so the dual starburst identity stays readable between bursts */}
      {isBrand &&
        rays.map(({ idx, strokeW, color, x1, y1, x2, y2 }) => (
          <line
            key={`base-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={strokeW}
            strokeLinecap="round"
            opacity={variant === 'cyan' ? 0.24 : 0.22}
          />
        ))}

      {rays.map(({ idx, strokeW, color, x1, y1, x2, y2 }) => (
        <line
          key={`ray-${idx}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          pathLength={isBurst || isBrand ? 100 : undefined}
          stroke={color}
          strokeWidth={strokeW}
          strokeLinecap="round"
          className={isBurst ? 'firework-ray' : isBrand ? 'brand-burst-ray' : undefined}
          style={
            isBurst || isBrand
              ? { '--ray-delay': `${(idx % 4) * 0.028}s` }
              : undefined
          }
        />
      ))}
    </svg>
  );
}

export function BrandMark({ compact = false }) {
  const [burstCycle, setBurstCycle] = useState(0);

  return (
    <div
      className="brand-mark"
      onMouseEnter={() => setBurstCycle((c) => c + 1)}
      style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 10 : 12 }}
    >
      <div
        key={burstCycle}
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: compact ? '6px 14px 6px 8px' : '8px 20px 8px 10px'
        }}
      >
        {/* Left-center chunky Cyan starburst (like Zeta reference) */}
        <div
          style={{
            position: 'absolute',
            left: compact ? 8 : 10,
            top: '52%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none'
          }}
        >
          <div
            className="brand-burst-shell"
            style={{ '--brand-duration': '3.4s', '--brand-delay': '0s' }}
          >
            <StarburstRaySvg variant="cyan" size={compact ? 50 : 62} mode="brand" />
          </div>
        </div>

        {/* Upper-right fine Magenta starburst (like Zeta reference) */}
        <div
          style={{
            position: 'absolute',
            right: compact ? -4 : -4,
            top: compact ? -6 : -7,
            pointerEvents: 'none'
          }}
        >
          <div
            className="brand-burst-shell"
            style={{ '--brand-duration': '3.4s', '--brand-delay': '-0.65s' }}
          >
            <StarburstRaySvg variant="magenta" size={compact ? 42 : 54} mode="brand" />
          </div>
        </div>

        <span
          className="font-display"
          style={{
            position: 'relative',
            zIndex: 2,
            fontSize: compact ? '1.55rem' : '1.9rem',
            fontWeight: 800,
            color: '#FFFFFF',
            letterSpacing: '-0.045em',
            lineHeight: 1,
            textShadow: '0 2px 10px rgba(20, 7, 44, 0.72)'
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

export function HeroStarburstArt({ fireworkRef }) {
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
      <FireworkCanvas ref={fireworkRef} />
      {HERO_BURSTS.map((burst) => (
        <div
          key={burst.id}
          style={{
            position: 'absolute',
            opacity: burst.opacity,
            ...burst.pos
          }}
        >
          <div
            className="firework-burst-shell"
            style={{
              '--burst-duration': burst.duration,
              '--burst-delay': burst.delay
            }}
          >
            <StarburstRaySvg variant={burst.variant} size={burst.size} mode="burst" />
          </div>
        </div>
      ))}
    </div>
  );
}
