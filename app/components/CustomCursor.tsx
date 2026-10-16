'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { setCursorMode, subscribeCursorMode, type CursorMode } from '../hooks/useCursorMode';
import { useIsTouchDevice } from '../hooks/useIsTouchDevice';

let lastX = 0;
let lastY = 0;
let initialized = false;

const RING_SPRING = { stiffness: 220, damping: 20, mass: 0.6 };
const HOVER_SELECTOR = 'a, button, [role="button"]';

const SPOKE_DIAMETERS = [0, 30, 60, 90, 120, 150]; // 6 diameters spanning across the circle
const BASE_SPEED = 0.55; // gentle ambient spin speed (deg/frame)
const CLICK_BURST_SPEED = 20; // fast spin burst when clicked
const DECELERATION_RATE = 0.978; // lower slowdown rate: spins down much more slowly and smoothly

const CURSOR_TAMIL_MAP: Record<string, string> = {
  Menu: 'பட்டியல்',
  Close: 'மூடுக',
  About: 'அறிமுகம்',
  Events: 'நிகழ்வுகள்',
  Homepage: 'முகப்பு',
  Play: 'தொடங்கு',
  Pause: 'நிறுத்து',
  Email: 'மின்னஞ்சல்',
  'Recompile to Change the Language': 'மொழியை மாற்றுக',
};

export default function CustomCursor() {
  const pathname = usePathname();
  const hidden = useIsTouchDevice();
  const [hovering, setHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [mode, setMode] = useState<CursorMode>('');

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const ringX = useSpring(mouseX, RING_SPRING);
  const ringY = useSpring(mouseY, RING_SPRING);
  const wheelRotation = useMotionValue(0);

  const velocityRef = useRef(BASE_SPEED);

  useEffect(() => {
    if (hidden) return;

    if (!initialized) {
      lastX = window.innerWidth / 2;
      lastY = window.innerHeight / 2;
      initialized = true;
    }
    mouseX.set(lastX);
    mouseY.set(lastY);

    let rafId: number | null = null;
    const onMouseMove = (e: MouseEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
      mouseX.set(lastX);
      mouseY.set(lastY);

      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const target = document.elementFromPoint(lastX, lastY);
        setHovering(!!target?.closest(HOVER_SELECTOR));

        const cursorEl = target?.closest<HTMLElement>('[data-cursor]');
        setCursorMode(cursorEl?.dataset.cursor ?? '');
      });
    };

    const onMouseDown = () => {
      velocityRef.current = CLICK_BURST_SPEED; // spin fast immediately
      setIsClicked(true);
    };

    const onMouseUp = () => {
      setIsClicked(false);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [hidden, mouseX, mouseY]);

  // Continuous animation loop: spins fast on click and smoothly slows down to original speed
  useEffect(() => {
    if (hidden) return;
    let animId: number;
    let currentAngle = 0;

    const tick = () => {
      if (velocityRef.current > BASE_SPEED) {
        // Gradual, prolonged deceleration back to normal ambient speed
        velocityRef.current = Math.max(BASE_SPEED, velocityRef.current * DECELERATION_RATE);
      }
      currentAngle = (currentAngle + velocityRef.current) % 360;
      wheelRotation.set(currentAngle);
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [hidden, wheelRotation]);

  useEffect(() => subscribeCursorMode(setMode), []);

  useEffect(() => {
    queueMicrotask(() => {
      setHovering(false);
      setIsClicked(false);
      setCursorMode('');
    });
  }, [pathname]);

  if (hidden) return null;

  return (
    <>
      {/* Center Pointer Dot (Negative Blend) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999999] rounded-full"
        style={{
          x: mouseX,
          y: mouseY,
          translate: '-50% -50%',
          width: 5,
          height: 5,
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          mixBlendMode: 'difference',
          willChange: 'transform',
        }}
        animate={{ scale: hovering ? 0 : isClicked ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
      />

      {/* Circular Cursor with 6 Spinning Diameters (Negative Blend) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[999998] rounded-full flex items-center justify-center overflow-hidden"
        style={{
          x: ringX,
          y: ringY,
          translate: '-50% -50%',
          width: 38,
          height: 38,
          borderRadius: '50%',
          border: '1.5px solid #ffffff',
          mixBlendMode: 'difference',
          willChange: 'transform',
        }}
        animate={{
          scale: isClicked ? 1.35 : hovering ? 1.7 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Continuous spinning container with click burst deceleration */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ rotate: wheelRotation }}
        >
          {SPOKE_DIAMETERS.map((deg) => (
            <div
              key={deg}
              className="absolute top-1/2 left-0 w-full h-[1px]"
              style={{
                transform: `translateY(-50%) rotate(${deg}deg)`,
                backgroundColor: '#ffffff',
                opacity: 0.85,
              }}
            />
          ))}
          {/* Central hub */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{ backgroundColor: '#ffffff', opacity: 0.95 }}
          />
        </motion.div>
      </motion.div>
      <AnimatePresence>
        {mode && (
          <motion.div
            key={mode}
            className="fixed top-0 left-0 pointer-events-none z-[999999] whitespace-nowrap
              rounded-full border border-[#d49b6a]/40 bg-[#23150d] px-2.5 py-1
              text-[10px] font-bold tracking-[0.1em] text-[#d49b6a]"
            style={{ x: mouseX, y: mouseY, translate: '16px 16px', willChange: 'transform' }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            {CURSOR_TAMIL_MAP[mode] || mode}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
