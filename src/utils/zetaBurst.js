export const ZETA_BURST_STYLES = {
  cyan: {
    key: 'cyan',
    primary: '#00E5FF',
    secondary: '#14B8A6',
    rayCount: 28,
    primaryWidth: 3.1,
    secondaryWidth: 2.2
  },
  magenta: {
    key: 'magenta',
    primary: '#E845A6',
    secondary: '#D946EF',
    rayCount: 34,
    primaryWidth: 1.45,
    secondaryWidth: 1.05
  }
};

/**
 * Creates a geometric radial starburst matching the Zeta reference aesthetic:
 * varied-length rounded rays (chunky cyan or crisp fine magenta) that shoot
 * outward, bloom briefly, streak out to their tips, and disappear completely.
 */
export function createZetaBurst({
  x,
  y,
  maxRadius,
  styleKey = 'cyan',
  delayMs = 0,
  durationMs = 950,
  strokeScale = 1
}) {
  const style = ZETA_BURST_STYLES[styleKey] || ZETA_BURST_STYLES.cyan;
  const rotationOffset = Math.random() * Math.PI * 2;
  const isCyan = style.key === 'cyan';

  const rays = Array.from({ length: style.rayCount }, (_, idx) => {
    const jitter = (Math.random() - 0.5) * (isCyan ? 0.08 : 0.055);
    const angle = rotationOffset + (idx / style.rayCount) * Math.PI * 2 + jitter;
    const tier = Math.random();

    let reach;
    if (tier > 0.6) {
      reach = 0.88 + Math.random() * 0.14;
    } else if (tier > 0.25) {
      reach = 0.62 + Math.random() * 0.2;
    } else {
      reach = 0.38 + Math.random() * 0.18;
    }

    const innerRatio = 0.1 + Math.random() * 0.12;
    const isPrimary = idx % 3 !== 0;

    return {
      angle,
      reach,
      innerRatio,
      width: (isPrimary ? style.primaryWidth : style.secondaryWidth) * strokeScale,
      color: isPrimary ? style.primary : style.secondary
    };
  });

  return {
    x,
    y,
    styleKey: style.key,
    primaryColor: style.primary,
    maxRadius,
    delayMs,
    durationMs,
    elapsedMs: 0,
    rays
  };
}

/**
 * Draws one Zeta-style radial starburst frame. Returns false when complete.
 */
export function drawZetaBurst(ctx, burst, dtMs, maxOpacity = 0.95) {
  if (burst.delayMs > 0) {
    burst.delayMs -= dtMs;
    return true;
  }

  burst.elapsedMs += dtMs;
  const p = burst.elapsedMs / burst.durationMs;
  if (p >= 1) return false;

  // Phase 1 (0..0.24): rapid radial explosion from center
  // Phase 2 (0.24..0.40): brief crisp peak bloom
  // Phase 3 (0.40..0.90): inner tail races to outer tip while fading to 0
  // Phase 4 (0.90..1.00): completely gone
  if (p >= 0.9) return true;

  let tipEase;
  let tailEase;
  let alpha;

  if (p < 0.24) {
    const t = p / 0.24;
    tipEase = 1 - Math.pow(1 - t, 3.2);
    tailEase = 0;
    alpha = Math.min(1, t * 1.6);
  } else if (p < 0.4) {
    const t = (p - 0.24) / 0.16;
    tipEase = 1 + t * 0.04;
    tailEase = t * 0.12;
    alpha = 1;
  } else {
    const t = (p - 0.4) / 0.5;
    tipEase = 1.04 + t * 0.16;
    tailEase = 0.12 + Math.pow(t, 1.15) * 1.05;
    alpha = 1 - Math.pow(t, 1.35);
  }

  const finalAlpha = Math.max(0, Math.min(1, alpha)) * maxOpacity;
  if (finalAlpha <= 0.01) return true;

  ctx.save();
  ctx.lineCap = 'round';

  // Core burst flash & expanding shockwave ring
  if (p < 0.3) {
    const ringT = p / 0.3;
    const ringAlpha = (1 - ringT) * finalAlpha * 0.78;

    ctx.beginPath();
    ctx.arc(burst.x, burst.y, 3 + ringT * (burst.maxRadius * 0.36), 0, Math.PI * 2);
    ctx.strokeStyle = hexToRgba(burst.primaryColor, ringAlpha);
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (p < 0.16) {
      const coreAlpha = (1 - p / 0.16) * finalAlpha * 0.9;
      ctx.beginPath();
      ctx.arc(burst.x, burst.y, 3.5 * (1 - p / 0.16) + 1.2, 0, Math.PI * 2);
      ctx.fillStyle = hexToRgba('#FFFFFF', coreAlpha);
      ctx.fill();
    }
  }

  for (let i = 0; i < burst.rays.length; i += 1) {
    const ray = burst.rays[i];
    const targetLen = burst.maxRadius * ray.reach;
    const startBase = targetLen * ray.innerRatio;
    const outerR = startBase + (targetLen - startBase) * tipEase;
    const innerR = startBase + (targetLen - startBase) * tailEase;

    if (outerR <= innerR + 0.8) continue;

    const x1 = burst.x + Math.cos(ray.angle) * innerR;
    const y1 = burst.y + Math.sin(ray.angle) * innerR;
    const x2 = burst.x + Math.cos(ray.angle) * outerR;
    const y2 = burst.y + Math.sin(ray.angle) * outerR;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = hexToRgba(ray.color, finalAlpha);
    ctx.lineWidth = ray.width;
    ctx.stroke();
  }

  ctx.restore();
  return true;
}

export function hexToRgba(hex, alpha) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}
