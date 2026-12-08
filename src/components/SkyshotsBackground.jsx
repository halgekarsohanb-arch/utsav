import React, { useEffect, useRef } from 'react';
import { createZetaBurst, drawZetaBurst, hexToRgba, ZETA_BURST_STYLES } from '../utils/zetaBurst';

/**
 * Crisp geometric Zeta-style radial starburst skyshots:
 * - Ascending skyshot rocket trail
 * - Paired cyan (chunky) & magenta (fine) geometric radial ray bursts
 *   that shoot outward, streak to their tips, and disappear cleanly.
 */
export function SkyshotsBackground({
  variant = 'hero',
  isNightTheme = false,
  className = ''
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId = null;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rockets = [];
    const bursts = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = variant === 'ambient' ? window.innerWidth : parent?.clientWidth || window.innerWidth;
      height = variant === 'ambient' ? window.innerHeight : parent?.clientHeight || 540;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const pickTargetPoint = () => {
      const isMobile = width < 640;
      if (variant === 'hero') {
        const minX = isMobile ? 0.62 : 0.52;
        const spanX = isMobile ? 0.32 : 0.42;
        const minY = isMobile ? 0.14 : 0.14;
        const spanY = isMobile ? 0.34 : 0.45;
        return {
          x: width * (minX + Math.random() * spanX),
          y: height * (minY + Math.random() * spanY)
        };
      }
      const onLeftMargin = Math.random() > 0.5;
      return {
        x: onLeftMargin
          ? width * (0.04 + Math.random() * 0.12)
          : width * (0.84 + Math.random() * 0.12),
        y: height * (0.16 + Math.random() * 0.6)
      };
    };

    const spawnPaired = (x, y, styleKey = 'cyan') => {
      const isMobile = width < 640;
      const baseRadius =
        variant === 'hero'
          ? isMobile
            ? 48 + Math.random() * 26
            : 74 + Math.random() * 40
          : isMobile
            ? 36 + Math.random() * 18
            : 52 + Math.random() * 30;

      const companionKey = styleKey === 'cyan' ? 'magenta' : 'cyan';
      const offsetX = styleKey === 'cyan' ? 22 + Math.random() * 20 : -(22 + Math.random() * 20);
      const offsetY = styleKey === 'cyan' ? -(14 + Math.random() * 16) : 14 + Math.random() * 16;

      bursts.push(
        createZetaBurst({
          x,
          y,
          maxRadius: baseRadius,
          styleKey,
          delayMs: 0,
          durationMs: 950
        })
      );

      bursts.push(
        createZetaBurst({
          x: x + offsetX,
          y: y + offsetY,
          maxRadius: baseRadius * 0.84,
          styleKey: companionKey,
          delayMs: 160,
          durationMs: 950
        })
      );
    };

    const launchSkyshot = () => {
      const target = pickTargetPoint();
      const startX = target.x + (Math.random() - 0.5) * 32;
      const startY = variant === 'hero' ? height + 8 : target.y + 160;
      const styleKey = Math.random() > 0.45 ? 'cyan' : 'magenta';

      rockets.push({
        x: startX,
        y: startY,
        targetX: target.x,
        targetY: target.y,
        vx: (target.x - startX) / 20,
        vy: (target.y - startY) / 20,
        styleKey,
        color: ZETA_BURST_STYLES[styleKey].primary,
        trail: []
      });
    };

    resize();
    window.addEventListener('resize', resize);

    const maxOpacity = variant === 'hero' ? 0.92 : isNightTheme ? 0.5 : 0.38;

    if (prefersReduced) {
      if (variant === 'hero') {
        spawnPaired(width * 0.74, height * 0.3, 'cyan');
      } else {
        spawnPaired(width * 0.08, height * 0.32, 'cyan');
        spawnPaired(width * 0.91, height * 0.48, 'magenta');
      }
      bursts.forEach((b) => {
        b.delayMs = 0;
        drawZetaBurst(ctx, b, b.durationMs * 0.3, maxOpacity);
      });
      return () => window.removeEventListener('resize', resize);
    }

    // Launch an initial rocket immediately so skyshots shoot up and burst right away
    launchSkyshot();

    let lastTime = performance.now();
    let launchTimerMs = 0;
    const launchIntervalMs = variant === 'hero' ? 1250 : 1750;

    const tick = (now) => {
      const dtMs = Math.min(now - lastTime, 42);
      const dt = dtMs / 16.667;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      launchTimerMs += dtMs;

      if (launchTimerMs >= launchIntervalMs && rockets.length < 2 && bursts.length < 4) {
        launchTimerMs = 0;
        launchSkyshot();
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;

        ctx.lineCap = 'round';
        for (let t = 0; t < r.trail.length - 1; t += 1) {
          const a = r.trail[t];
          const b = r.trail[t + 1];
          const alpha = ((t + 1) / r.trail.length) * (variant === 'hero' ? 0.7 : 0.44);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = hexToRgba(r.color, alpha);
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.1, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY) {
          spawnPaired(r.x, r.y, r.styleKey);
          rockets.splice(i, 1);
        }
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const alive = drawZetaBurst(ctx, bursts[i], dtMs, maxOpacity);
        if (!alive) {
          bursts.splice(i, 1);
        }
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [variant, isNightTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: variant === 'ambient' ? 'fixed' : 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0
      }}
    />
  );
}
