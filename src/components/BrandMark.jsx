import React from 'react';
import { FireworkCanvas } from './FireworkCanvas';

const HERO_BURSTS = [
  {
    id: 'top-right-magenta',
    color: '#E845A6',
    size: 320,
    opacity: 0.65,
    duration: '3.6s',
    delay: '0s',
    pos: { right: '6%', top: '-10%' }
  },
  {
    id: 'bottom-right-cyan',
    color: '#1CE8D0',
    size: 280,
    opacity: 0.58,
    duration: '4.1s',
    delay: '-1.5s',
    pos: { right: '24%', bottom: '-18%' }
  },
  {
    id: 'upper-mid-gold',
    color: '#FFD166',
    size: 190,
    opacity: 0.45,
    duration: '4.4s',
    delay: '-2.7s',
    pos: { right: '38%', top: '2%' }
  },
  {
    id: 'far-right-cyan',
    color: '#1CE8D0',
    size: 210,
    opacity: 0.48,
    duration: '4.8s',
    delay: '-0.9s',
    pos: { right: '-2%', bottom: '18%' }
  },
  {
    id: 'top-left-magenta',
    color: '#E845A6',
    size: 175,
    opacity: 0.25,
    duration: '5.2s',
    delay: '-3.1s',
    pos: { left: '2%', top: '-8%' }
  }
];

function StarburstRaySvg({ color = '#1CE8D0', size = 64, className = '', mode = 'static' }) {
  const isBurst = mode === 'burst';
  const isBrand = mode === 'brand';

  const rays = Array.from({ length: 24 }, (_, idx) => {
    const angle = (idx * 360) / 24;
    const isMajor = idx % 2 === 0;
    const innerR = isMajor ? 6 : 11;
    const outerR = isMajor ? 27 : 21.5;
    const strokeW = isMajor ? 2.1 : 1.25;
    const rad = (angle * Math.PI) / 180;
    const x1 = 32 + innerR * Math.cos(rad);
    const y1 = 32 + innerR * Math.sin(rad);
    const x2 = 32 + outerR * Math.cos(rad);
    const y2 = 32 + outerR * Math.sin(rad);
    const sparkR = outerR + 2.4;
    const sx = 32 + sparkR * Math.cos(rad);
    const sy = 32 + sparkR * Math.sin(rad);

    return { idx, isMajor, strokeW, x1, y1, x2, y2, sx, sy };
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
      {isBurst && (
        <>
          <circle className="firework-core" cx="32" cy="32" r="8" fill={color} opacity="0.55" />
          <circle className="firework-core" cx="32" cy="32" r="4" fill="#FFFFFF" />
        </>
      )}

      {isBrand &&
        rays.map(({ idx, isMajor, strokeW, x1, y1, x2, y2 }) => (
          <line
            key={`base-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth={strokeW}
            strokeLinecap="round"
            opacity={isMajor ? 0.36 : 0.2}
          />
        ))}

      {rays.map(({ idx, isMajor, strokeW, x1, y1, x2, y2 }) => (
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
          opacity={isBurst || isBrand ? undefined : isMajor ? 0.95 : 0.72}
          className={isBurst ? 'firework-ray' : isBrand ? 'brand-burst-ray' : undefined}
          style={
            isBurst || isBrand
              ? { '--ray-delay': `${(idx % 3) * 0.045}s` }
              : undefined
          }
        />
      ))}

      {(isBurst || isBrand) &&
        rays
          .filter((r) => r.isMajor)
          .map(({ idx, sx, sy }) => (
            <circle
              key={`spark-${idx}`}
              cx={sx}
              cy={sy}
              r={idx % 4 === 0 ? 1.45 : 1.05}
              fill={idx % 4 === 0 ? '#FFFFFF' : color}
              className={isBurst ? 'firework-tip-spark' : 'brand-burst-spark'}
            />
          ))}
    </svg>
  );
}

export function BrandMark({ compact = false }) {
  return (
    <div
      className="brand-mark"
      style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 8 : 10 }}
    >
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
          <div
            className="brand-burst-shell"
            style={{ '--brand-duration': '3.4s', '--brand-delay': '0s' }}
          >
            <StarburstRaySvg color="#1CE8D0" size={compact ? 42 : 52} mode="brand" />
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: -6,
            top: -4,
            pointerEvents: 'none'
          }}
        >
          <div
            className="brand-burst-shell"
            style={{ '--brand-duration': '3.9s', '--brand-delay': '-1.6s' }}
          >
            <StarburstRaySvg color="#E845A6" size={compact ? 34 : 42} mode="brand" />
          </div>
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
            <StarburstRaySvg color={burst.color} size={burst.size} mode="burst" />
          </div>
        </div>
      ))}
    </div>
  );
}
