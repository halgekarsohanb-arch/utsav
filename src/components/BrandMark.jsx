import React, { useEffect, useRef } from 'react';
import { FireworkCanvas } from './FireworkCanvas';
import { createZetaBurst, drawZetaBurst } from '../utils/zetaBurst';

export function BrandMark({ compact = false }) {
  const canvasRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const width = compact ? 108 : 136;
    const height = compact ? 62 : 76;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const bursts = [];

    const spawnLogoBursts = () => {
      bursts.length = 0;
      const strokeScale = compact ? 0.66 : 0.78;
      bursts.push(
        createZetaBurst({
          x: width * 0.45,
          y: height * 0.52,
          maxRadius: compact ? 23 : 29,
          styleKey: 'cyan',
          delayMs: 0,
          durationMs: 1080,
          strokeScale
        })
      );
      bursts.push(
        createZetaBurst({
          x: width * 0.7,
          y: height * 0.36,
          maxRadius: compact ? 20 : 25,
          styleKey: 'magenta',
          delayMs: 200,
          durationMs: 1080,
          strokeScale
        })
      );
    };

    if (prefersReduced) {
      spawnLogoBursts();
      bursts.forEach((b) => {
        b.delayMs = 0;
        drawZetaBurst(ctx, b, b.durationMs * 0.3, 0.95);
      });
      return undefined;
    }

    let rafId = 0;
    let lastTime = performance.now();
    let pauseTimerMs = 0;
    const pauseBetweenCyclesMs = 800;

    triggerRef.current = () => {
      pauseTimerMs = 0;
      spawnLogoBursts();
    };

    spawnLogoBursts();

    const tick = (now) => {
      const dtMs = Math.min(now - lastTime, 42);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (bursts.length > 0) {
        for (let i = bursts.length - 1; i >= 0; i -= 1) {
          const alive = drawZetaBurst(ctx, bursts[i], dtMs, 0.98);
          if (!alive) {
            bursts.splice(i, 1);
          }
        }
      } else {
        pauseTimerMs += dtMs;
        if (pauseTimerMs >= pauseBetweenCyclesMs) {
          pauseTimerMs = 0;
          spawnLogoBursts();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      triggerRef.current = null;
      window.cancelAnimationFrame(rafId);
    };
  }, [compact]);

  return (
    <div
      className="brand-mark"
      onMouseEnter={() => triggerRef.current?.()}
      style={{ display: 'inline-flex', alignItems: 'center', gap: compact ? 10 : 12 }}
    >
      <div
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: compact ? '6px 14px 6px 8px' : '8px 20px 8px 10px'
        }}
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '52%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
            zIndex: 1
          }}
        />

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
    </div>
  );
}
