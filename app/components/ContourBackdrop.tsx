'use client';

import { useEffect, useRef } from 'react';

const BG = '#23150d';
const INK = '#d49b6a';
const CELL_W = 12;
const CELL_H = 18;
const CHARS = ['*', '<', '>', '%', '$', '#', '?', '"'];
const DRIFT_FPS = 20;
const SCROLL_FPS = 30;
const WHEEL_SPEED = 0.6; // radians / second
const SPINDLE_RATIO = 4; // spindle turns this many times per wheel turn
const TAU = Math.PI * 2;

type Seg = { x1: number; y1: number; x2: number; y2: number; w: number };

function segDist(px: number, py: number, s: Seg) {
  const vx = s.x2 - s.x1;
  const vy = s.y2 - s.y1;
  const l2 = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, ((px - s.x1) * vx + (py - s.y1) * vy) / l2));
  const qx = s.x1 + vx * t;
  const qy = s.y1 + vy * t;
  return { d: Math.hypot(px - qx, py - qy), t, len: Math.sqrt(l2) };
}

export default function SpinningWheelBackdrop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fam = getComputedStyle(document.documentElement)
      .getPropertyValue('--font-terminal')
      .trim();
    const font = `${CELL_H - 4}px ${fam || 'ui-monospace'}, monospace`;

    let cssW = 0;
    let cssH = 0;
    let cols = 0;
    let rows = 0;
    let translateY = 0;
    let drawnAtY = -1e9;
    let drawnAtT = -1e9;

    // geometry (canvas pixel space, so the wheel stays fixed in the viewport)
    let wcx = 0, wcy = 0, R = 0, hubR = 0;
    let scx = 0, scy = 0, sr = 0;
    let belts: Seg[] = [];
    let frame: Seg[] = [];
    let tuft = { x: 0, y: 0, r: 0 };

    const layout = () => {
      R = Math.min(cssH * 0.36, cssW * 0.26);
      wcx = cssW * 0.66;
      wcy = cssH * 0.44;
      hubR = R * 0.09;
      sr = R * 0.11;
      scx = wcx - R * 1.7;
      scy = wcy - R * 0.1;

      // open belt = two external tangents between wheel rim and spindle pulley
      const dx = scx - wcx;
      const dy = scy - wcy;
      const d = Math.hypot(dx, dy);
      const base = Math.atan2(dy, dx);
      const beta = Math.acos(Math.min(1, (R - sr) / d));
      belts = [1, -1].map((s) => {
        const th = base + s * beta;
        return {
          x1: wcx + R * Math.cos(th),
          y1: wcy + R * Math.sin(th),
          x2: scx + sr * Math.cos(th),
          y2: scy + sr * Math.sin(th),
          w: 4,
        };
      });

      const benchY1 = scy + R * 1.05;
      const benchY2 = wcy + R * 0.95;
      frame = [
        { x1: scx - sr * 3, y1: benchY1, x2: wcx + R * 0.25, y2: benchY2, w: 7 }, // bench
        { x1: scx, y1: scy + sr, x2: scx, y2: benchY1 - 4, w: 5 }, // spindle post
        { x1: wcx, y1: wcy, x2: wcx - R * 0.15, y2: benchY2 - 6, w: 6 }, // wheel support
        { x1: scx - sr * 3, y1: benchY1, x2: scx - sr * 5, y2: benchY1 + R * 0.4, w: 5 }, // legs
        { x1: wcx + R * 0.25, y1: benchY2, x2: wcx + R * 0.32, y2: benchY2 + R * 0.4, w: 5 },
      ];
      tuft = { x: scx - sr * 6.5, y: scy - sr * 3.2, r: sr * 1.7 };
    };

    const measure = () => {
      cssW = wrap.clientWidth;
      cssH = Math.min(wrap.clientHeight, window.innerHeight + CELL_H * 6);
      canvas.width = Math.max(1, cssW);
      canvas.height = Math.max(1, cssH);
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.font = font;
      ctx.textBaseline = 'top';
      cols = Math.ceil(cssW / CELL_W) + 1;
      rows = Math.ceil(cssH / CELL_H) + 1;
      layout();
      drawnAtY = -1e9;
      drawnAtT = -1e9;
    };

    const trackScroll = () => {
      const top = wrap.getBoundingClientRect().top;
      const maxT = Math.max(0, wrap.clientHeight - cssH);
      const ty = Math.min(maxT, Math.max(0, -top));
      if (ty !== translateY) {
        translateY = ty;
        canvas.style.transform = `translate3d(0, ${ty}px, 0)`;
      }
    };

    const n = CHARS.length;
    const mod = (a: number, m: number) => ((a % m) + m) % m;
    const SPOKE_STEP = TAU / 10;

    const draw = (t: number) => {
      const wa = t * WHEEL_SPEED;
      const sa = wa * SPINDLE_RATIO;
      ctx.globalAlpha = 1;
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.fillStyle = INK;

      for (let y = 0; y < rows; y++) {
        const py = y * CELL_H + CELL_H / 2;
        for (let x = 0; x < cols; x++) {
          const px = x * CELL_W + CELL_W / 2;
          let ch = '';
          let alpha = 0;

          // ---- big wheel ----
          const dx = px - wcx;
          const dy = py - wcy;
          const r = Math.hypot(dx, dy);
          if (r < R + 9) {
            const th = Math.atan2(dy, dx) - wa;
            if (Math.abs(r - R) < 7) {
              ch = CHARS[Math.floor(mod(th, TAU) / TAU * 48) % n];
              alpha = 0.6;
            } else if (r < hubR) {
              ch = r < hubR * 0.5 ? '$' : '#';
              alpha = 0.75;
            } else if (r < R - 7) {
              const a = mod(th, SPOKE_STEP);
              const dist = Math.min(a, SPOKE_STEP - a) * r;
              if (dist < 5) {
                ch = CHARS[Math.floor(r / 20) % n];
                alpha = 0.42;
              }
            }
          }

          // ---- spindle pulley ----
          if (!ch) {
            const sx = px - scx;
            const sy = py - scy;
            const s = Math.hypot(sx, sy);
            if (s < sr + 6) {
              const th = Math.atan2(sy, sx) - sa;
              if (Math.abs(s - sr) < 5) {
                ch = CHARS[Math.floor(mod(th, TAU) / TAU * 12) % n];
                alpha = 0.7;
              } else if (s < sr - 5) {
                const a = mod(th, Math.PI);
                if (Math.min(a, Math.PI - a) * s < 4 || s < 6) {
                  ch = '%';
                  alpha = 0.7;
                }
              }
            }
          }

          // ---- belt (marching < >) ----
          if (!ch) {
            for (const b of belts) {
              const r2 = segDist(px, py, b);
              if (r2.d < b.w) {
                const k = Math.floor((r2.t * r2.len) / CELL_W + t * 6 * Math.sign(WHEEL_SPEED));
                ch = mod(k, 2) ? '<' : '>';
                alpha = 0.5;
                break;
              }
            }
          }

          // ---- frame ----
          if (!ch) {
            for (const f of frame) {
              const r2 = segDist(px, py, f);
              if (r2.d < f.w) {
                ch = r2.d < f.w * 0.5 ? '#' : '=';
                alpha = 0.38;
                break;
              }
            }
          }

          // ---- spindle rod + thread + cotton tuft ----
          if (!ch) {
            const tx = px - tuft.x;
            const ty = py - tuft.y;
            const tr = Math.hypot(tx, ty);
            const puff = 1 + Math.sin(Math.atan2(ty, tx) * 5 + t * 2) * 0.18;
            if (tr < tuft.r * puff) {
              ch = Math.sin(x * 12.9 + y * 78.2 + t * 3) > 0.2 ? '*' : '"';
              alpha = 0.6;
            } else {
              // thread, vibrating between tuft and spindle tip
              const tipX = scx - sr * 1.2;
              const u = (tipX - px) / Math.max(1, tipX - tuft.x);
              if (u > 0 && u < 1) {
                const baseY = scy + (tuft.y + tuft.r * 0.4 - scy) * u;
                const wob = Math.sin(t * 9 + u * 10) * 3 * Math.sin(u * Math.PI);
                if (Math.abs(py - (baseY + wob)) < 3.5) {
                  ch = mod(x + y, 2) ? '?' : '"';
                  alpha = 0.55;
                }
              }
              // spindle rod
              if (!ch && px < scx && px > scx - sr * 3.5 && Math.abs(py - scy) < 3.5) {
                ch = '-';
                alpha = 0.6;
              }
            }
          }

          if (ch) {
            ctx.globalAlpha = alpha;
            ctx.fillText(ch, x * CELL_W, y * CELL_H);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    measure();
    const t0 = performance.now();
    trackScroll();
    draw(0);

    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    window.addEventListener('resize', measure);

    if (reduced) {
      let rafR = 0;
      const onScroll = () => {
        cancelAnimationFrame(rafR);
        rafR = requestAnimationFrame(() => {
          const before = translateY;
          trackScroll();
          if (translateY !== before) draw(0);
        });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => {
        ro.disconnect();
        window.removeEventListener('resize', measure);
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(rafR);
      };
    }

    let raf = 0;
    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(wrap);

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      trackScroll();
      const scrolled = translateY !== drawnAtY;
      const minGap = 1000 / (scrolled ? SCROLL_FPS : DRIFT_FPS);
      if (now - drawnAtT < minGap) return;
      drawnAtY = translateY;
      drawnAtT = now;
      draw((now - t0) / 1000);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div aria-hidden ref={wrapRef} className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute left-0 top-0 block will-change-transform" />
    </div>
  );
}