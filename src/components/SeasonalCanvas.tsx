import { useEffect, useRef } from 'react';
import type { ResolvedSeason, ThemeMode } from '../utils/portfolio';

interface SeasonalCanvasProps {
  season: ResolvedSeason;
  theme: ThemeMode;
  burstNonce: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  tilt: number;
  spin: number;
  kind: 'flake' | 'petal' | 'rain' | 'spark';
  color: string;
  temporary?: boolean;
}

const IS_DARK_THEME = (theme: ThemeMode): boolean => theme === 'dark' || theme === 'mekong';

function createParticle(
  season: Exclude<ResolvedSeason, 'off'>,
  width: number,
  height: number,
  dark: boolean,
  randomY = true,
  temporary = false
): Particle {
  const x = Math.random() * width;
  const y = randomY ? Math.random() * height : season === 'water_festival' ? height + 20 : -20;

  if (season === 'christmas') {
    const palette = dark
      ? ['rgba(255,255,255,0.85)', 'rgba(186,230,253,0.75)']
      : ['rgba(255,255,255,0.95)', 'rgba(125,211,252,0.7)'];
    return {
      x,
      y,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (temporary ? 1.45 : 0.55) + Math.random() * 0.9,
      size: 2.2 + Math.random() * 3.4,
      alpha: 0.45 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
      tilt: 0,
      spin: (Math.random() - 0.5) * 0.02,
      kind: 'flake',
      color: palette[Math.floor(Math.random() * palette.length)],
      temporary,
    };
  }

  if (season === 'spring') {
    const palette = dark
      ? ['rgba(251,207,232,0.65)', 'rgba(253,164,175,0.55)']
      : ['rgba(244,114,182,0.45)', 'rgba(251,113,133,0.4)'];
    return {
      x,
      y,
      vx: 0.25 + Math.random() * 0.45,
      vy: 0.55 + Math.random() * 0.65,
      size: 4 + Math.random() * 4,
      alpha: 0.5 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      tilt: Math.random() * Math.PI,
      spin: 0.01 + Math.random() * 0.02,
      kind: 'petal',
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  if (season === 'khmer_new_year') {
    const palette = dark
      ? ['rgba(253,224,71,0.65)', 'rgba(254,249,195,0.7)']
      : ['rgba(217,119,6,0.45)', 'rgba(250,204,21,0.65)'];
    return {
      x,
      y,
      vx: (Math.random() - 0.5) * 0.35,
      vy: 0.45 + Math.random() * 0.6,
      size: 3.5 + Math.random() * 3.5,
      alpha: 0.45 + Math.random() * 0.4,
      phase: Math.random() * Math.PI * 2,
      tilt: Math.random() * Math.PI,
      spin: 0.015 + Math.random() * 0.02,
      kind: 'petal',
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  if (season === 'monsoon') {
    return {
      x,
      y,
      vx: -1.1,
      vy: 6.5 + Math.random() * 3.5,
      size: 11 + Math.random() * 10,
      alpha: dark ? 0.24 : 0.22,
      phase: 0,
      tilt: 0,
      spin: 0,
      kind: 'rain',
      color: dark ? 'rgba(147,197,253,0.55)' : 'rgba(14,116,144,0.38)',
    };
  }

  // water_festival
  const palette = ['rgba(251,191,36,0.72)', 'rgba(251,146,60,0.6)'];
  return {
    x,
    y,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -(0.4 + Math.random() * 0.55),
    size: 2.2 + Math.random() * 2.8,
    alpha: 0.45 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    tilt: 0,
    spin: 0,
    kind: 'spark',
    color: palette[Math.floor(Math.random() * palette.length)],
  };
}

export function SeasonalCanvas({ season, theme, burstNonce }: SeasonalCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const seasonRef = useRef<ResolvedSeason>(season);
  const darkRef = useRef<boolean>(IS_DARK_THEME(theme));

  seasonRef.current = season;
  darkRef.current = IS_DARK_THEME(theme);

  useEffect(() => {
    if (season === 'off') {
      particlesRef.current = [];
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const baseCount = season === 'monsoon' ? 38 : season === 'christmas' ? 34 : 24;
    particlesRef.current = Array.from({ length: baseCount }, () =>
      createParticle(season, width, height, darkRef.current, true)
    );

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;

      const list = particlesRef.current;
      for (let i = list.length - 1; i >= 0; i -= 1) {
        const p = list[i];

        if (!reducedMotion) {
          if (p.kind === 'rain') {
            p.x += p.vx;
            p.y += p.vy;
          } else {
            p.x += p.vx + Math.sin(t + p.phase) * 0.32;
            p.y += p.vy;
            p.tilt += p.spin;
          }

          if (p.kind === 'spark') {
            if (p.y < -25) {
              p.y = height + 20;
              p.x = Math.random() * width;
            }
          } else if (p.y > height + 25 || p.x < -30 || p.x > width + 30) {
            if (p.temporary) {
              list.splice(i, 1);
              continue;
            }
            p.y = -18;
            p.x = Math.random() * width;
          }
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;

        if (p.kind === 'flake') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          if (p.size > 3.6) {
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(p.x - p.size * 1.25, p.y);
            ctx.lineTo(p.x + p.size * 1.25, p.y);
            ctx.moveTo(p.x, p.y - p.size * 1.25);
            ctx.lineTo(p.x, p.y + p.size * 1.25);
            ctx.stroke();
          }
        } else if (p.kind === 'petal') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.tilt);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'rain') {
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2.2, p.y + p.size);
          ctx.stroke();
        } else {
          const glow = 0.65 + 0.35 * Math.sin(t * 2.2 + p.phase);
          ctx.globalAlpha = p.alpha * glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    drawFrame(0);
    if (reducedMotion) {
      window.addEventListener('resize', resize);
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    let rafId = 0;
    let lastPaint = 0;
    const tick = (now: number) => {
      if (!document.hidden && now - lastPaint >= 33) {
        lastPaint = now;
        drawFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [season, theme]);

  useEffect(() => {
    if (burstNonce === 0 || seasonRef.current === 'off') return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const active = seasonRef.current;
    const burst = Array.from({ length: 24 }, () =>
      createParticle(active, width, height, darkRef.current, false, true)
    );
    particlesRef.current = [...particlesRef.current, ...burst];
  }, [burstNonce]);

  if (season === 'off') {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="seasonal-canvas"
      data-season={season}
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
