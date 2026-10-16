'use client';

import { useEffect, useState } from 'react';

/**
 * Realistic great (walking) spinning wheel as a website background.
 * Pure SVG (no images, no symbols): lit brick wall, wooden frame with grain, turned spokes,
 * drive band, spindle with a growing cop, and cotton thread. The wheel spins slowly.
 * Drop it inside any `relative` section or fixed across pages.
 */

const VB = '0 0 1600 900';
const CX = 1150;
const CY = 380;
const R = 300;
const SPIN_SECONDS = 18;
const SPOKE = 'M26,-13 L58,-15 Q74,-19 90,-11 L296,-5.5 L296,5.5 L90,11 Q74,19 58,15 L26,13 Z';

function Beam({
  x1, y1, x2, y2, w, fill = 'url(#gwWood)',
}: { x1: number; y1: number; x2: number; y2: number; w: number; fill?: string }) {
  const len = Math.round(Math.hypot(x2 - x1, y2 - y1) * 100) / 100;
  const a = Math.round(((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI) * 100) / 100;
  return (
    <g transform={`translate(${x1} ${y1}) rotate(${a})`} suppressHydrationWarning>
      <rect x={0} y={-w / 2} width={len} height={w} rx={w * 0.18} fill={fill} filter="url(#gwGrain)" />
      <rect x={2} y={-w / 2 + 1.5} width={Math.max(0, len - 4)} height={Math.max(1.5, w * 0.06)} fill="#ffdcaa" opacity={0.22} />
      <rect x={2} y={w / 2 - 3} width={Math.max(0, len - 4)} height={2} fill="#000" opacity={0.25} />
    </g>
  );
}

export default function ContourBackdrop() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const svgProps = {
    viewBox: VB,
    preserveAspectRatio: 'xMaxYMid slice',
    className: 'absolute inset-0 h-full w-full',
  } as const;

  const spin = reduced ? null : (
    <animateTransform
      attributeName="transform"
      type="rotate"
      from={`0 ${CX} ${CY}`}
      to={`360 ${CX} ${CY}`}
      dur={`${SPIN_SECONDS}s`}
      repeatCount="indefinite"
    />
  );

  return (
    <div aria-hidden suppressHydrationWarning className="pointer-events-none absolute inset-0 overflow-hidden" style={{ background: '#1a0f08' }}>
      {/* --------- layer 1: wall, floor, shadows --------- */}
      <svg {...svgProps}>
        <defs>
          <radialGradient id="gwWall" cx={CX} cy={CY} r="950" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#80563a" />
            <stop offset="0.45" stopColor="#4a2f1b" />
            <stop offset="1" stopColor="#170d07" />
          </radialGradient>
          <pattern id="gwBrick" width="160" height="80" patternUnits="userSpaceOnUse">
            <g stroke="#000" strokeOpacity=".4" strokeWidth="3">
              <path d="M0 0H160M0 40H160M0 0V40M80 40V80" />
            </g>
            <g stroke="#ffd9b0" strokeOpacity=".07" strokeWidth="1.5">
              <path d="M0 2H160M0 42H160" />
            </g>
          </pattern>
          <linearGradient id="gwFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2e1d11" />
            <stop offset="1" stopColor="#0f0804" />
          </linearGradient>
          <filter id="gwNoise" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer><feFuncA type="linear" slope="0.3" /></feComponentTransfer>
          </filter>
          <filter id="gwBlur10" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="10" /></filter>
        </defs>
        <rect width="1600" height="900" fill="url(#gwWall)" />
        <rect width="1600" height="900" fill="url(#gwBrick)" />
        <rect width="1600" height="900" fill="#000" filter="url(#gwNoise)" opacity=".55" />
        <rect y="806" width="1600" height="94" fill="url(#gwFloor)" />
        <rect y="806" width="1600" height="94" fill="#000" filter="url(#gwNoise)" opacity=".5" />
        <rect y="800" width="1600" height="8" fill="#000" opacity=".35" filter="url(#gwBlur10)" />
        <g filter="url(#gwBlur10)" fill="#000">
          <ellipse cx="850" cy="812" rx="560" ry="13" opacity=".55" />
          <ellipse cx="430" cy="810" rx="46" ry="9" opacity=".6" />
          <ellipse cx="1258" cy="810" rx="46" ry="9" opacity=".6" />
          <ellipse cx="865" cy="810" rx="40" ry="8" opacity=".6" />
        </g>
      </svg>

      {/* --------- layer 2: the wheel (rotating) with its soft wall shadow --------- */}
      <svg {...svgProps}>
        <defs>
          <linearGradient id="gwSpoke" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3f2411" />
            <stop offset="0.3" stopColor="#9a6338" />
            <stop offset="0.5" stopColor="#b57a4b" />
            <stop offset="0.72" stopColor="#744622" />
            <stop offset="1" stopColor="#331d0e" />
          </linearGradient>
          <radialGradient id="gwKnob" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#d79a62" />
            <stop offset="1" stopColor="#4a2a14" />
          </radialGradient>
          <filter id="gwBlur7" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
          <g id="gwSil">
            <circle r={R} fill="none" strokeWidth="16" />
            {Array.from({ length: 10 }).map((_, i) => (
              <path key={i} d={SPOKE} stroke="none" transform={`rotate(${i * 36})`} />
            ))}
          </g>
        </defs>

        {/* shadow cast on the wall */}
        <g transform={`translate(${CX + 18} ${CY + 14})`} filter="url(#gwBlur7)" opacity=".5">
          <g>
            {spin && (
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${SPIN_SECONDS}s`} repeatCount="indefinite" />
            )}
            <use href="#gwSil" fill="#000" stroke="#000" />
          </g>
        </g>

        <g>
          {spin}
          {/* rim: felloes with a rounded profile */}
          <circle cx={CX} cy={CY} r={R + 3} fill="none" stroke="#8a5a34" strokeWidth="4" opacity=".55" />
          <circle cx={CX} cy={CY} r={R} fill="none" stroke="#6c4426" strokeWidth="14" />
          <circle cx={CX} cy={CY} r={R + 7} fill="none" stroke="#b07a4a" strokeWidth="1.6" opacity=".6" />
          <circle cx={CX} cy={CY} r={R - 7} fill="none" stroke="#2b160a" strokeWidth="2" opacity=".8" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = ((i * 72 + 20) * Math.PI) / 180;
            const x1 = CX + Math.cos(a) * (R - 7), y1 = CY + Math.sin(a) * (R - 7);
            const x2 = CX + Math.cos(a) * (R + 7), y2 = CY + Math.sin(a) * (R + 7);
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#24120a" strokeWidth="2" opacity=".85" />;
          })}
          {/* turned spokes */}
          {Array.from({ length: 10 }).map((_, i) => (
            <g key={i} transform={`translate(${CX} ${CY}) rotate(${i * 36})`}>
              <path d={SPOKE} fill="url(#gwSpoke)" />
              <circle cx="298" cy="0" r="4.2" fill="#24120a" />
            </g>
          ))}
          {/* driving knob on one spoke */}
          <g transform={`translate(${CX} ${CY}) rotate(36)`}>
            <circle cx="100" cy="0" r="15" fill="url(#gwKnob)" stroke="#2b160a" strokeWidth="1.5" />
          </g>
        </g>
      </svg>

      {/* --------- layer 3: frame, spindle, band, thread, cotton (static + small motions) --------- */}
      <svg {...svgProps}>
        <defs>
          <linearGradient id="gwWood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a3519" />
            <stop offset="0.18" stopColor="#9b6638" />
            <stop offset="0.45" stopColor="#7c4d28" />
            <stop offset="0.8" stopColor="#523018" />
            <stop offset="1" stopColor="#34200f" />
          </linearGradient>
          <linearGradient id="gwWoodD" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3d2411" />
            <stop offset="0.3" stopColor="#6a4222" />
            <stop offset="1" stopColor="#22140a" />
          </linearGradient>
          <filter id="gwGrain" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.45" numOctaves="3" seed="3" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.09  0 0 0 0 0.03  0 0 0 1.8 -0.6" result="g" />
            <feComposite in="g" in2="SourceAlpha" operator="in" result="gc" />
            <feBlend in="SourceGraphic" in2="gc" mode="multiply" />
          </filter>
          <radialGradient id="gwBall" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#c58b57" />
            <stop offset="1" stopColor="#3d2411" />
          </radialGradient>
          <radialGradient id="gwHub" cx=".4" cy=".35" r=".8">
            <stop offset="0" stopColor="#b98350" />
            <stop offset="1" stopColor="#3a210f" />
          </radialGradient>
          <radialGradient id="gwIron" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#e2dccd" />
            <stop offset="0.6" stopColor="#6d665b" />
            <stop offset="1" stopColor="#242424" />
          </radialGradient>
          <linearGradient id="gwCop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fbf4e3" />
            <stop offset="0.55" stopColor="#d9ccb0" />
            <stop offset="1" stopColor="#8f8266" />
          </linearGradient>
          <pattern id="gwWind" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <path d="M0 0V7" stroke="#6f6248" strokeOpacity=".5" strokeWidth="1.2" />
          </pattern>
          <pattern id="gwStripes" width="14" height="14" patternUnits="userSpaceOnUse">
            <rect width="14" height="14" fill="#2a160a" />
            <rect y="0" width="14" height="5" fill="#c58b57" />
            {!reduced && (
              <animateTransform attributeName="patternTransform" type="translate" from="0 0" to="0 14" dur="0.45s" repeatCount="indefinite" />
            )}
          </pattern>
          <radialGradient id="gwCotton" cx=".4" cy=".35" r=".75">
            <stop offset="0" stopColor="#fffefa" />
            <stop offset="1" stopColor="#dcd1b8" />
          </radialGradient>
          <filter id="gwFluff" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.6" /></filter>
        </defs>

        {/* legs and bench */}
        <Beam x1={535} y1={582} x2={430} y2={806} w={22} fill="url(#gwWoodD)" />
        <Beam x1={1240} y1={734} x2={1258} y2={806} w={22} />
        <Beam x1={880} y1={644} x2={865} y2={806} w={20} fill="url(#gwWoodD)" />
        <Beam x1={1186} y1={725} x2={CX} y2={CY} w={18} fill="url(#gwWoodD)" />
        <Beam x1={1027} y1={689} x2={CX} y2={CY} w={30} />
        <Beam x1={460} y1={566} x2={1264} y2={740} w={36} />

        {/* turned head post with rings and finial */}
        <Beam x1={466} y1={572} x2={370} y2={314} w={26} />
        {[0.28, 0.46, 0.64, 0.82].map((f, i) => (
          <ellipse key={i} cx={466 - 96 * f} cy={572 - 258 * f} rx="17" ry={i % 2 ? 4 : 6.5} transform={`rotate(-20.4 ${466 - 96 * f} ${572 - 258 * f})`}
            fill={i % 2 ? '#2d190c' : 'url(#gwWood)'} stroke="#24120a" strokeWidth="1" />
        ))}
        <circle cx="370" cy="314" r="20" fill="url(#gwBall)" stroke="#24120a" strokeWidth="1.2" />

        {/* rear maiden + spindle */}
        <Beam x1={769} y1={634} x2={769} y2={548} w={14} />
        <line x1="774" y1="549" x2="235" y2="470" stroke="#3a3328" strokeWidth="6" strokeLinecap="round" />
        <line x1="774" y1="548" x2="235" y2="469" stroke="#a89774" strokeWidth="4" strokeLinecap="round" />
        <line x1="774" y1="546.6" x2="235" y2="467.6" stroke="#eadfc2" strokeWidth="1.2" opacity=".8" />
        <circle cx="437" cy="500" r="9" fill="url(#gwIron)" stroke="#1d1d1d" strokeWidth="1" />

        {/* cop of wound thread */}
        <g transform="translate(550 516) rotate(8.3)">
          <ellipse rx="100" ry="22" fill="url(#gwCop)" />
          <ellipse rx="100" ry="22" fill="url(#gwWind)" />
          <ellipse rx="100" ry="22" fill="none" stroke="#5c5037" strokeOpacity=".6" strokeWidth="1.2" />
        </g>

        {/* whorl: seen edge-on, grooved */}
        <g transform="translate(685 536) rotate(8.3)">
          <rect x="-11" y="-31" width="22" height="62" rx="6" fill="url(#gwWood)" stroke="#24120a" strokeWidth="1.2" />
          <rect x="-3.5" y="-31" width="7" height="62" fill="url(#gwStripes)" />
        </g>

        {/* open drive band, with a knot travelling round it */}
        <g fill="none" strokeLinecap="round">
          <path d="M913.6 195.2 L686 507" stroke="#1d1007" strokeWidth="3.4" />
          <path d="M1073.4 670 L680 566" stroke="#1d1007" strokeWidth="3.4" />
          <path d="M913.6 194.4 L686 506.2" stroke="#7d5632" strokeWidth="1" opacity=".7" />
          <path d="M1073.4 669.2 L680 565.2" stroke="#7d5632" strokeWidth="1" opacity=".7" />
          <path d="M913.6 195.2 L686 507" stroke="#d6a56e" strokeWidth="3" strokeDasharray="3 380">
            {!reduced && <animate attributeName="stroke-dashoffset" from="0" to="383" dur="5s" repeatCount="indefinite" />}
          </path>
          <path d="M1073.4 670 L680 566" stroke="#d6a56e" strokeWidth="3" strokeDasharray="3 380">
            {!reduced && <animate attributeName="stroke-dashoffset" from="0" to="-383" dur="5s" repeatCount="indefinite" />}
          </path>
        </g>

        {/* hub sits in front of the post top */}
        <circle cx={CX} cy={CY} r="31" fill="url(#gwHub)" stroke="#24120a" strokeWidth="2" />
        <circle cx={CX} cy={CY} r="11" fill="url(#gwIron)" stroke="#1d1d1d" strokeWidth="1" />

        {/* roving of cotton, drafted and twisted into thread */}
        <g>
          {!reduced && (
            <animateTransform attributeName="transform" type="translate" values="0 -1.2;0 1.2;0 -1.2" dur="0.14s" repeatCount="indefinite" />
          )}
          <path d="M96 372 Q165 440 235 470" fill="none" stroke="#efe6d2" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M96 372 Q165 440 235 470" fill="none" stroke="#9b8c6c" strokeWidth="2.6" strokeDasharray="2 7" strokeLinecap="round">
            {!reduced && <animate attributeName="stroke-dashoffset" from="0" to="-18" dur="0.35s" repeatCount="indefinite" />}
          </path>
        </g>
        <g filter="url(#gwFluff)" fill="url(#gwCotton)">
          <circle cx="70" cy="368" r="27" />
          <circle cx="95" cy="380" r="20" />
          <circle cx="52" cy="348" r="19" />
          <circle cx="86" cy="347" r="18" />
          <circle cx="60" cy="388" r="17" />
          <circle cx="102" cy="360" r="14" />
          <circle cx="40" cy="372" r="14" />
        </g>
      </svg>

      {/* keep page text readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(23,13,7,.88) 0%, rgba(23,13,7,.5) 38%, rgba(23,13,7,0) 70%), radial-gradient(ellipse at 70% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,.55) 100%)',
        }}
      />
    </div>
  );
}