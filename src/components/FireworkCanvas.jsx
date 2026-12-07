import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const FIREWORK_PALETTES = [
  ['#1CE8D0', '#8FFCF0', '#FFFFFF'], // Cyan spark
  ['#E845A6', '#FF94D6', '#FFFFFF'], // Magenta burst
  ['#FFD166', '#F59E0B', '#FFF3C4'], // Festive gold
  ['#1CE8D0', '#E845A6', '#FFD166'], // Utsav multicolor
  ['#C084FC', '#1CE8D0', '#FFFFFF']  // Royal violet & cyan
];

const SHELL_TYPES = ['peony', 'ring', 'willow'];
const MAX_PARTICLES = 450;

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

export const FireworkCanvas = forwardRef(function FireworkCanvas(_, ref) {
  const canvasRef = useRef(null);
  const engineRef = useRef(null);

  useImperativeHandle(ref, () => ({
    burstAt(x, y) {
      engineRef.current?.spawnBurst(x, y);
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
    const particles = [];
    const flashes = [];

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

    function createParticle(x, y, angle, speed, color, options = {}) {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const {
        decay = randomRange(0.014, 0.024),
        gravity = 0.048,
        friction = 0.962,
        size = randomRange(1.5, 2.7),
        twinkle = Math.random() > 0.35
      } = options;

      particles.push({
        x,
        y,
        prevX: x,
        prevY: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        alpha: 1,
        decay,
        gravity,
        friction,
        size,
        twinkle,
        phase: Math.random() * Math.PI * 2
      });
    }

    function spawnBurst(x, y, forcedPalette) {
      const palette = forcedPalette || pickRandom(FIREWORK_PALETTES);
      const shellType = pickRandom(SHELL_TYPES);

      flashes.push({
        x,
        y,
        radius: 4,
        maxRadius: randomRange(28, 46),
        alpha: 0.72,
        color: palette[0]
      });

      if (shellType === 'ring') {
        const outerCount = 28;
        const innerCount = 16;
        const outerSpeed = randomRange(3.2, 4.4);
        const innerSpeed = outerSpeed * 0.52;

        for (let i = 0; i < outerCount; i += 1) {
          const angle = (i / outerCount) * Math.PI * 2 + randomRange(-0.04, 0.04);
          createParticle(x, y, angle, outerSpeed + randomRange(-0.2, 0.2), palette[0], {
            decay: 0.017,
            size: 2.3
          });
        }
        for (let i = 0; i < innerCount; i += 1) {
          const angle = (i / innerCount) * Math.PI * 2;
          createParticle(x, y, angle, innerSpeed, palette[1] || '#FFFFFF', {
            decay: 0.022,
            size: 1.9
          });
        }
        return;
      }

      if (shellType === 'willow') {
        const count = 34;
        for (let i = 0; i < count; i += 1) {
          const angle = randomRange(0, Math.PI * 2);
          const speed = randomRange(1.6, 4.2);
          createParticle(x, y, angle, speed, i % 3 === 0 ? '#FFD166' : pickRandom(palette), {
            decay: randomRange(0.011, 0.016),
            gravity: 0.068,
            friction: 0.952,
            size: randomRange(1.8, 2.8),
            twinkle: true
          });
        }
        return;
      }

      const count = Math.floor(randomRange(36, 52));
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + randomRange(-0.12, 0.12);
        const speed = randomRange(1.5, 4.8);
        createParticle(x, y, angle, speed, pickRandom(palette), {
          decay: randomRange(0.015, 0.024),
          gravity: 0.046,
          friction: 0.962,
          size: randomRange(1.4, 2.6)
        });
      }
    }

    function launchRocket(biasRight = true) {
      if (width < 40 || height < 40) return;

      const x = biasRight
        ? randomRange(width * 0.45, width * 0.93)
        : randomRange(width * 0.08, width * 0.42);
      const targetX = Math.min(width - 24, Math.max(24, x + randomRange(-36, 36)));
      const targetY = randomRange(height * 0.14, height * 0.62);
      const startY = height + 8;
      const palette = pickRandom(FIREWORK_PALETTES);

      const frames = randomRange(28, 42);
      const gravity = 0.065;
      const vx = (targetX - x) / frames;
      const vy = (targetY - startY - 0.5 * gravity * frames * frames) / frames;

      rockets.push({
        x,
        y: startY,
        vx,
        vy,
        gravity,
        targetY,
        palette,
        trail: []
      });
    }

    function updateAndDraw(now) {
      const dt = Math.min((now - lastTime) / 16.667, 2.5);
      lastTime = now;

      if (!isPaused && now >= nextLaunchAt) {
        const biasRight = Math.random() < 0.78;
        launchRocket(biasRight);
        if (Math.random() < 0.35) {
          launchRocket(true);
        }
        nextLaunchAt = now + randomRange(750, 1450);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = flashes.length - 1; i >= 0; i -= 1) {
        const f = flashes[i];
        f.radius += (f.maxRadius - f.radius) * 0.22 * dt;
        f.alpha -= 0.065 * dt;
        if (f.alpha <= 0.01) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
        grad.addColorStop(0.45, `${f.color}66`);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 7) r.trail.shift();

        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += r.gravity * dt;

        for (let t = 0; t < r.trail.length; t += 1) {
          const pt = r.trail[t];
          const ratio = (t + 1) / r.trail.length;
          ctx.fillStyle = r.palette[0];
          ctx.globalAlpha = ratio * 0.55;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5 * ratio, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.4) {
          spawnBurst(r.x, r.y, r.palette);
          rockets.splice(i, 1);
        }
      }

      ctx.lineCap = 'round';
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.prevX = p.x;
        p.prevY = p.y;
        const drag = Math.pow(p.friction, dt);
        p.vx *= drag;
        p.vy = p.vy * drag + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        const flicker =
          p.twinkle && p.alpha < 0.45
            ? 0.45 + 0.55 * Math.abs(Math.sin(now * 0.028 + p.phase))
            : 1;

        ctx.globalAlpha = Math.max(0, p.alpha * flicker);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = Math.max(0, p.alpha * flicker * 0.65);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(updateAndDraw);
    }

    function handleVisibility() {
      isPaused = document.hidden;
      if (!isPaused) {
        lastTime = performance.now();
        nextLaunchAt = lastTime + 250;
      }
    }

    engineRef.current = { spawnBurst };
    resize();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) {
      ro.observe(canvas.parentElement);
    } else {
      window.addEventListener('resize', resize);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    // Immediate opening bursts so fireworks pop as soon as the page loads
    let secondBurstTimer = null;
    if (width > 0 && height > 0) {
      spawnBurst(width * 0.84, height * 0.24, FIREWORK_PALETTES[1]);
      secondBurstTimer = window.setTimeout(() => {
        if (!isPaused && width > 0) {
          spawnBurst(width * 0.68, height * 0.68, FIREWORK_PALETTES[0]);
        }
      }, 280);
    }
    nextLaunchAt = performance.now() + 650;
    rafId = window.requestAnimationFrame(updateAndDraw);

    return () => {
      engineRef.current = null;
      if (secondBurstTimer !== null) {
        window.clearTimeout(secondBurstTimer);
      }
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
