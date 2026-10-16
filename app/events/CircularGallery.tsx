'use client';

import { useEffect, useRef } from 'react';
// @ts-expect-error ogl doesn't provide full ambient types
import { Renderer, Camera, Transform, Mesh, Program, Plane, Texture } from 'ogl';
import type { GalleryEvent } from './eventsData';

/* ─── GLSL ─────────────────────────────────────────────────────────────── */
const VERT = /* glsl */ `
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  uniform sampler2D uTexture;
  uniform float uBorderRadius;
  uniform float uAlpha;
  uniform float uAspect;
  uniform float uTextureAspect;
  varying vec2 vUv;

  float roundedRectSDF(vec2 p, vec2 halfSize, float r) {
    vec2 q = abs(p) - halfSize + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
    float d = roundedRectSDF(p, vec2(0.5 * uAspect, 0.5), uBorderRadius);
    if (d > 0.0) discard;

    vec2 scale = vec2(1.0, 1.0);
    if (uAspect > uTextureAspect) {
      scale.y = uTextureAspect / uAspect;
    } else {
      scale.x = uAspect / uTextureAspect;
    }
    vec2 uv = (vUv - 0.5) * scale + 0.5;

    vec4 texColor = texture2D(uTexture, uv);
    gl_FragColor = vec4(texColor.rgb, texColor.a * uAlpha);
  }
`;

/* ─── Constants ──────────────────────────────────────────────────────────── */
const PLANE_W = 3.4;
const PLANE_H = 3.12;
const SPACING = PLANE_W + 0.5;
const PLANE_ASPECT = PLANE_W / PLANE_H;
const CAM_Z = 6;
const FOV = 45;
const TAN_HALF_FOV_V = Math.tan((FOV * 0.5 * Math.PI) / 180);

function makePlaceholderCanvas(text: string, index: number) {
  const colors = ['#23150d', '#3e271b', '#4a2f1c', '#2c180e'];
  const bg = colors[index % colors.length];
  const c = Object.assign(document.createElement('canvas'), {
    width: 600,
    height: 380,
  });
  const ctx = c.getContext('2d');
  if (!ctx) return c;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 600, 380);

  // Subtle decorative pattern
  ctx.fillStyle = 'rgba(212, 155, 106, 0.15)';
  for (let x = 20; x < 600; x += 30) {
    for (let y = 20; y < 380; y += 30) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Border outline
  ctx.strokeStyle = '#d49b6a';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 580, 360);

  // Text
  ctx.fillStyle = '#dfc6ab';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 300, 190);
  return c;
}

interface CircularGalleryProps {
  items: GalleryEvent[];
  bend?: number;
  textColor?: string;
  borderRadius?: number;
  onEventClick?: (item: GalleryEvent) => void;
}

export default function CircularGallery({
  items = [],
  bend = 1.2,
  textColor = '#d49b6a',
  borderRadius = 0.05,
  onEventClick,
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollRef = useRef(0);
  const targetScrollRef = useRef(0);

  useEffect(() => {
    if (!items.length) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: any;
    try {
      renderer = new Renderer({
        alpha: true,
        antialias: true,
        dpr: Math.min(window.devicePixelRatio || 1, 2),
      });
    } catch (e) {
      console.warn('WebGL initialization failed in CircularGallery:', e);
      return;
    }

    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    container.appendChild(gl.canvas);
    gl.canvas.style.position = 'absolute';
    gl.canvas.style.inset = '0';
    gl.canvas.style.width = '100%';
    gl.canvas.style.height = '100%';
    gl.canvas.style.touchAction = 'pan-y';

    const camera = new Camera(gl, { fov: FOV, near: 0.1, far: 100 });
    camera.position.z = CAM_Z;

    const scene = new Transform();
    const geometry = new Plane(gl, { width: PLANE_W, height: PLANE_H });

    const meshes = items.map((item, i) => {
      const texture = new Texture(gl, {
        generateMipmaps: false,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR,
      });

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        texture.image = img;
        program.uniforms.uTextureAspect.value = img.naturalWidth / img.naturalHeight;
      };
      img.onerror = () => {
        texture.image = makePlaceholderCanvas(item.title, i);
        program.uniforms.uTextureAspect.value = 600 / 380;
      };
      img.src = item.image;

      setTimeout(() => {
        if (!img.complete || img.naturalWidth === 0) {
          texture.image = makePlaceholderCanvas(item.title, i);
          program.uniforms.uTextureAspect.value = 600 / 380;
        }
      }, 1200);

      const program = new Program(gl, {
        vertex: VERT,
        fragment: FRAG,
        uniforms: {
          uTexture: { value: texture },
          uBorderRadius: { value: borderRadius },
          uAlpha: { value: 1.0 },
          uAspect: { value: PLANE_ASPECT },
          uTextureAspect: { value: PLANE_ASPECT },
        },
        transparent: true,
      });

      const mesh = new Mesh(gl, { geometry, program });
      mesh.setParent(scene);
      mesh._itemData = item;
      mesh._index = i;
      return mesh;
    });

    const clampScroll = (v: number) => {
      const half = ((items.length - 1) * SPACING) / 2;
      return Math.max(-half, Math.min(half, v));
    };

    const tanHalfFovH = (w: number, h: number) => TAN_HALF_FOV_V * (w / h);

    const projectToScreen = (wx: number, wy: number, wz: number, w: number, h: number) => {
      const vz = CAM_Z - wz;
      const invVz = 1 / vz;
      const thfH = tanHalfFovH(w, h);
      const sx = ((wx * invVz) / thfH + 1) * 0.5 * w;
      const sy = ((-wy * invVz) / TAN_HALF_FOV_V + 1) * 0.5 * h;
      return { sx, sy };
    };

    const centerIndex = (items.length - 1) / 2;

    const updatePositions = (scroll: number, w: number, h: number) => {
      meshes.forEach((mesh: any, i: number) => {
        const offset = (i - centerIndex) * SPACING + scroll;

        const arcY = -bend * offset * offset * 0.018;
        const arcZ = -Math.abs(offset) * bend * 0.12;
        const rotY = -offset * bend * 0.07;
        const proximity = Math.abs(offset) / SPACING;
        const sc = Math.max(0.72, 1 - proximity * 0.12);

        mesh.position.set(offset, arcY, arcZ);
        mesh.rotation.y = rotY;
        mesh.scale.set(sc, sc, 1);

        const fade = Math.max(0, 1 - (Math.abs(offset) / (SPACING * items.length * 0.6)) * 0.8);
        mesh.program.uniforms.uAlpha.value = fade;

        const labelEl = labelRefs.current[i];
        if (labelEl && w && h) {
          const bottomY = arcY - PLANE_H * sc * 0.5 - 0.2;
          const { sx, sy } = projectToScreen(offset, bottomY, arcZ, w, h);
          labelEl.style.transform = `translate(${sx}px, ${sy}px) translate(-50%, 0)`;
          labelEl.style.opacity = String(Math.min(1, fade * 1.4));
        }
      });
    };

    let canvasW = 0;
    let canvasH = 0;

    const resize = () => {
      canvasW = container.offsetWidth;
      canvasH = container.offsetHeight;
      if (!canvasW || !canvasH) return;
      renderer.setSize(canvasW, canvasH);
      camera.perspective({ aspect: canvasW / canvasH });
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId: number;
    const LERP_FACTOR = 0.07;

    targetScrollRef.current = clampScroll(centerIndex * SPACING);
    scrollRef.current = targetScrollRef.current;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      scrollRef.current += (targetScrollRef.current - scrollRef.current) * LERP_FACTOR;
      updatePositions(scrollRef.current, canvasW, canvasH);
      renderer.render({ scene, camera });
    };
    tick();

    let isDragging = false;
    let dragStartClientX = 0;
    let dragStartScroll = 0;

    const onWheel = (e: WheelEvent) => {
      const dir = Math.sign(e.deltaY);
      if (!dir) return;

      const delta = dir * SPACING * 0.35;
      const currentTarget = targetScrollRef.current;
      const nextTarget = currentTarget - delta;
      const half = ((items.length - 1) * SPACING) / 2;
      const EDGE_EPSILON = 0.001;

      const pushingPastLeftEdge = currentTarget <= -half + EDGE_EPSILON && nextTarget < -half;
      const pushingPastRightEdge = currentTarget >= half - EDGE_EPSILON && nextTarget > half;

      if (pushingPastLeftEdge || pushingPastRightEdge) return;

      e.preventDefault();
      targetScrollRef.current = clampScroll(nextTarget);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartClientX = e.clientX;
      dragStartScroll = targetScrollRef.current;
      gl.canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const delta = (e.clientX - dragStartClientX) * 0.008 * SPACING;
      targetScrollRef.current = clampScroll(dragStartScroll + delta);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      const moved = Math.abs(e.clientX - dragStartClientX);
      isDragging = false;

      if (moved < 8 && onEventClick) {
        let closest = meshes[0];
        let closestDist = Infinity;
        meshes.forEach((m: any) => {
          const d = Math.abs(m.position.x);
          if (d < closestDist) {
            closestDist = d;
            closest = m;
          }
        });
        if (closestDist < SPACING * 0.65) {
          onEventClick(closest._itemData);
        }
      }
    };

    gl.canvas.addEventListener('wheel', onWheel, { passive: false });
    gl.canvas.addEventListener('pointerdown', onPointerDown);
    gl.canvas.addEventListener('pointermove', onPointerMove);
    gl.canvas.addEventListener('pointerup', onPointerUp);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.canvas.removeEventListener('wheel', onWheel);
      gl.canvas.removeEventListener('pointerdown', onPointerDown);
      gl.canvas.removeEventListener('pointermove', onPointerMove);
      gl.canvas.removeEventListener('pointerup', onPointerUp);
      if (gl.canvas.parentNode === container) container.removeChild(gl.canvas);
      renderer.gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [items, bend, borderRadius, onEventClick]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[480px] sm:h-[540px] md:h-[620px] overflow-hidden select-none"
    >
      {items.map((item, i) => (
        <button
          key={item.id}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
          onClick={() => onEventClick?.(item)}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            transform: 'translate(-50%, 0)',
            color: textColor,
            fontSize: 'clamp(12px, 1.35vw, 15px)',
            fontWeight: '700',
            letterSpacing: '0.02em',
            textShadow: '0 1px 3px rgba(0,0,0,0.5)',
            background: 'rgba(35,21,13,0.85)',
            border: '1px solid rgba(212,155,106,0.6)',
            borderRadius: '10px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(4px)',
            cursor: 'pointer',
            padding: '7px 16px',
            pointerEvents: 'auto',
            whiteSpace: 'nowrap',
            transition: 'color 0.2s, border-color 0.2s, background 0.2s',
            zIndex: 2,
          }}
          aria-label={`${item.title} – விதிகளை காண்க`}
        >
          {item.title}
        </button>
      ))}

      <p
        style={{
          position: 'absolute',
          bottom: '12px',
          left: '50%',
          transform: 'translateX(-50%)',
          color: textColor,
          fontSize: '11px',
          opacity: 0.65,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
          zIndex: 2,
        }}
      >
        ← இழுக்கவும் அல்லது உருட்டவும் / Drag or Scroll →
      </p>
    </div>
  );
}
