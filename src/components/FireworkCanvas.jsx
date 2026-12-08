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

      const mainRadius = isMobile ? randomRange(52, 74) : randomRange(76, 118);
      const companionRadius = mainRadius * randomRange(0.76, 0.92);

      bursts.push(
        createZetaBurst({
          x,
          y,
          maxRadius: mainRadius,
          styleKey: mainStyle,
          delayMs: 0,
          durationMs: 1450
        })
      );

      // Offset companion burst like the Zeta cyan + upper-right magenta composition
      const offsetX = mainStyle === 'cyan' ? randomRange(28, 52) : randomRange(-50, -24);
      const offsetY = mainStyle === 'cyan' ? randomRange(-36, -16) : randomRange(16, 36);
      bursts.push(
        createZetaBurst({
          x: Math.max(36, Math.min(width - 36, x + offsetX)),
          y: Math.max(36, Math.min(height - 36, y + offsetY)),
          maxRadius: companionRadius,
          styleKey: companionStyle,
          delayMs: 180,
          durationMs: 1450
        })
      );
    }

    function launchRocket(biasRight = true) {
      if (width < 40 || height < 40) return;

      const x = biasRight
        ? randomRange(width * 0.48, width * 0.93)
        : randomRange(width * 0.08, width * 0.42);
      const targetX = Math.min(width - 36, Math.max(36, x + randomRange(-34, 34)));
      const targetY = randomRange(height * 0.16, height * 0.62);
      const startY = height + 8;
      const styleKey = Math.random() > 0.42 ? 'cyan' : 'magenta';

      const frames = randomRange(24, 36);
      const gravity = 0.055;
      const vx = (targetX - x) / frames;
      const vy = (targetY - startY - 0.5 * gravity * frames * frames) / frames;

      rockets.push({
        x,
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

      if (!isPaused && now >= nextLaunchAt && rockets.length < 3) {
        const biasRight = Math.random() < 0.8;
        launchRocket(biasRight);
        nextLaunchAt = now + randomRange(850, 1450);
      }

      ctx.clearRect(0, 0, width, height);

      // Update & draw ascending skyshots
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
          ctx.strokeStyle = hexToRgba(r.color, ratio * 0.72);
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          spawnPairedBurst(r.x, r.y, r.styleKey);
          rockets.splice(i, 1);
        }
      }

      // Draw crisp Zeta-style radial starbursts
      for (let i = bursts.length - 1; i >= 0; i -= 1) {
        const alive = drawZetaBurst(ctx, bursts[i], dtMs, 0.92);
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

    // Immediate opening Zeta-style paired bursts on load
    if (width > 0 && height > 0) {
      spawnPairedBurst(width * 0.76, height * 0.34, 'cyan');
    }
    nextLaunchAt = performance.now() + 650;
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
