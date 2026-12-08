import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { createZetaBurst, drawZetaBurst, hexToRgba, ZETA_BURST_STYLES } from '../utils/zetaBurst';

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

export const FireworkCanvas = forwardRef(function FireworkCanvas(_, ref) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useImperativeHandle(ref, () => ({
    burstAt(x, y) {
      engineRef.current?.spawnPairedBurst(x, y);
    }
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let lastTime = performance.now();
    let nextLaunchAt = 0;
    let isPaused = document.hidden;

    const rockets = [];
    const bursts = [];

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawnPairedBurst(x, y, primaryStyle = null) {
      const isMobile = width < 640;
      const mainStyle = primaryStyle || (Math.random() > 0.42 ? 'cyan' : 'magenta');
      const companionStyle = mainStyle === 'cyan' ? 'magenta' : 'cyan';

      const mainRadius = isMobile ? randomRange(52, 74) : randomRange(78, 114);
      const companionRadius = mainRadius * randomRange(0.76, 0.9);

      bursts.push(
        createZetaBurst({
          x,
          y,
          maxRadius: mainRadius,
          styleKey: mainStyle,
          delayMs: 0,
          durationMs: 960
        })
      );

      const offsetX = mainStyle === 'cyan' ? randomRange(26, 48) : randomRange(-46, -24);
      const offsetY = mainStyle === 'cyan' ? randomRange(-34, -14) : randomRange(14, 34);
      bursts.push(
        createZetaBurst({
          x: Math.max(36, Math.min(width - 36, x + offsetX)),
          y: Math.max(36, Math.min(height - 36, y + offsetY)),
          maxRadius: companionRadius,
          styleKey: companionStyle,
          delayMs: 160,
          durationMs: 960
        })
      );
    }

    function launchRocket() {
      if (width < 40 || height < 40) return;

      // Target open sky zones across upper hero, center gap, and right margin
      const zoneRoll = Math.random();
      let targetX;
      let targetY;
      if (zoneRoll < 0.4) {
        targetX = randomRange(width * 0.44, width * 0.62);
        targetY = randomRange(height * 0.12, height * 0.42);
      } else if (zoneRoll < 0.78) {
        targetX = randomRange(width * 0.68, width * 0.95);
        targetY = randomRange(height * 0.1, height * 0.36);
      } else {
        targetX = randomRange(width * 0.12, width * 0.42);
        targetY = randomRange(height * 0.1, height * 0.28);
      }

      const startX = Math.max(24, Math.min(width - 24, targetX + randomRange(-28, 28)));
      const startY = height + 8;
      const styleKey = Math.random() > 0.42 ? 'cyan' : 'magenta';

      const frames = randomRange(20, 28);
      const gravity = 0.055;
      const vx = (targetX - startX) / frames;
      const vy = (targetY - startY - 0.5 * gravity * frames * frames) / frames;

      rockets.push({
        x: startX,
        y: startY,
        vx,
        vy,
        gravity,
        targetY,
        styleKey,
        color: ZETA_BURST_STYLES[styleKey].primary,
        trail: []
      });
    }

    function updateAndDraw(now) {
      const dtMs = Math.min(now - lastTime, 42);
      const dt = dtMs / 16.667;
      lastTime = now;

      if (!isPaused && now >= nextLaunchAt && rockets.length < 2 && bursts.length < 4) {
        launchRocket();
        nextLaunchAt = now + randomRange(1150, 1700);
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += r.gravity * dt;

        ctx.lineCap = 'round';
        for (let t = 0; t < r.trail.length - 1; t += 1) {
          const a = r.trail[t];
          const b = r.trail[t + 1];
          const ratio = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = hexToRgba(r.color, ratio * 0.78);
          ctx.lineWidth = 2.1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          spawnPairedBurst(r.x, r.y, r.styleKey);
          rockets.splice(i, 1);
        }
      }

      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const alive = drawZetaBurst(ctx, bursts[i], dtMs, 0.95);
        if (!alive) {
          bursts.splice(i, 1);
        }
      }

      rafId = window.requestAnimationFrame(updateAndDraw);
    }

    function handleVisibility() {
      isPaused = document.hidden;
      if (!isPaused) {
        lastTime = performance.now();
        nextLaunchAt = lastTime + 250;
      }
    }

    engineRef.current = { spawnPairedBurst };
    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) {
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resize);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    if (width > 0 && height > 0) {
      spawnPairedBurst(width * 0.54, height * 0.26, 'cyan');
    }
    nextLaunchAt = performance.now() + 900;
    rafId = window.requestAnimationFrame(updateAndDraw);

    return () => {
      engineRef.current = null;
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (ro) {
        ro.disconnect();
      } else {
        window.removeEventListener('resize', resize);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        display: 'block'
      }}
    />
  );
});
