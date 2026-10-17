'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import type { GalleryEvent } from './eventsData';
import { CaretLeft, CaretRight, MapPin, CalendarBlank } from '@phosphor-icons/react';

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
  onEventClick,
}: CircularGalleryProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef(0);
  const targetScrollRef = useRef(0);
  const [currentScroll, setCurrentScroll] = useState(0);
  const [containerW, setContainerW] = useState(1000);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const hasMovedRef = useRef(false);

  // Spacing in offset units (each item is 1 unit apart)
  const maxScroll = Math.max(0, (items.length - 1) / 2);

  const clamp = useCallback((val: number) => {
    return Math.max(-maxScroll, Math.min(maxScroll, val));
  }, [maxScroll]);

  // Center on first or center item
  useEffect(() => {
    targetScrollRef.current = 0;
    scrollRef.current = 0;
  }, [items.length]);

  // Handle Resize
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setContainerW(containerRef.current.offsetWidth);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Animation Loop (Lerp Physics)
  useEffect(() => {
    let rafId: number;
    const LERP_FACTOR = 0.08;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const diff = targetScrollRef.current - scrollRef.current;
      if (Math.abs(diff) > 0.0005) {
        scrollRef.current += diff * LERP_FACTOR;
        setCurrentScroll(scrollRef.current);
      }
    };

    tick();
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Snap to nearest item when dragging stops
  const snapToNearest = useCallback(() => {
    const rounded = Math.round(targetScrollRef.current);
    targetScrollRef.current = clamp(rounded);
  }, [clamp]);

  // Pointer interactions (drag / touch / swipe)
  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    hasMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = targetScrollRef.current;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    if (Math.abs(deltaX) > 4) {
      hasMovedRef.current = true;
    }
    // Convert pixels to scroll units (approx 340px per item)
    const cardPx = Math.min(360, containerW * 0.7);
    const scrollDelta = -(deltaX / cardPx);
    targetScrollRef.current = clamp(dragStartScrollRef.current + scrollDelta);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    } catch {}
    snapToNearest();
  };

  // Wheel interaction
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      targetScrollRef.current = clamp(targetScrollRef.current + Math.sign(e.deltaX) * 0.4);
    } else if (Math.abs(e.deltaY) > 8) {
      targetScrollRef.current = clamp(targetScrollRef.current + Math.sign(e.deltaY) * 0.35);
    }
  };

  // Step left / right controls
  const step = (dir: number) => {
    targetScrollRef.current = clamp(targetScrollRef.current + dir);
  };

  const cardWidth = Math.min(320, Math.max(260, containerW * 0.65));
  const cardHeight = Math.round(cardWidth * 1.25);
  const spacingPx = cardWidth + 30;

  return (
    <div className="relative w-full overflow-hidden select-none py-6">
      {/* 3D Perspective Stage */}
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={onWheel}
        className="relative w-full h-[460px] sm:h-[520px] md:h-[580px] cursor-grab active:cursor-grabbing flex items-center justify-center overflow-hidden"
        style={{
          perspective: '1200px',
          perspectiveOrigin: '50% 50%',
          touchAction: 'pan-y',
        }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => {
            const centerIndex = (items.length - 1) / 2;
            const offset = i - centerIndex - currentScroll;

            // 3D Parabolic Curved Arc Coordinates
            const x = offset * spacingPx;
            const z = -Math.abs(offset) * bend * 110;
            const rotY = -offset * bend * 11;
            const y = -bend * offset * offset * 6;
            const scale = Math.max(0.72, 1 - Math.abs(offset) * 0.09);
            const opacity = Math.max(0.18, 1 - Math.abs(offset) * 0.36);
            const isCenter = Math.abs(offset) < 0.6;

            return (
              <div
                key={item.id}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!hasMovedRef.current) {
                    if (isCenter || items.length <= 2) {
                      onEventClick?.(item);
                    } else {
                      targetScrollRef.current = clamp(i - centerIndex);
                    }
                  }
                }}
                className={`absolute pointer-events-auto transition-shadow duration-300 rounded-2xl overflow-hidden border ${
                  isCenter || items.length <= 2
                    ? 'border-[#d49b6a] shadow-[0_0_35px_rgba(212,155,106,0.3)] ring-1 ring-[#d49b6a]/50'
                    : 'border-[#d49b6a]/30 shadow-2xl'
                } bg-[#160a04] flex flex-col group`}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) scale(${scale})`,
                  opacity,
                  zIndex: Math.round(100 - Math.abs(offset) * 10),
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                }}
              >
                {/* Visual Image Banner */}
                <div className="relative w-full h-[58%] overflow-hidden bg-[#23150d]">
                  <img
                    src={item.image || '/tce-banner.png'}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-60"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160a04] via-[#160a04]/40 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-md bg-[#23150d]/90 border border-[#d49b6a]/40 text-[#d49b6a] text-[10px] font-bold tracking-wider uppercase">
                      போட்டி #{i + 1}
                    </span>
                  </div>

                  <div className="absolute bottom-2 left-3 right-3 z-10">
                    <p className="text-[11px] text-[#d49b6a] font-semibold truncate flex items-center gap-1.5">
                      <MapPin size={12} weight="bold" className="shrink-0" />
                      <span className="truncate">{item.venue}</span>
                    </p>
                  </div>
                </div>

                {/* Content Details */}
                <div className="flex-1 p-4 flex flex-col justify-between bg-[#160a04]">
                  <div>
                    <h3 className="text-white text-base sm:text-lg font-clash font-bold leading-snug line-clamp-2 mb-1 group-hover:text-[#d49b6a] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#dfc6ab]/70 font-medium flex items-center gap-1.5">
                      <CalendarBlank size={12} weight="bold" className="shrink-0 text-[#d49b6a]" />
                      <span>{item.date}</span>
                    </p>
                  </div>

                  {/* Click to open rules */}
                  <div className="pt-2 border-t border-[#d49b6a]/15 flex items-center justify-between text-xs font-bold text-[#d49b6a]">
                    <span>விதிமுறைகள் & விவரங்கள்</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Controls & Navigation Hint */}
      <div className="flex items-center justify-center gap-6 mt-4">
        <button
          onClick={() => step(-1)}
          aria-label="முந்தைய நிகழ்வு"
          className="w-9 h-9 rounded-full border border-[#d49b6a]/40 bg-[#160a04] text-[#d49b6a] hover:bg-[#d49b6a] hover:text-[#160a04] transition-all flex items-center justify-center shadow-lg"
        >
          <CaretLeft size={18} weight="bold" />
        </button>

        <p className="text-xs text-[#d49b6a]/70 font-semibold tracking-wide">
          ← இழுக்கவும் அல்லது உருட்டவும் →
        </p>

        <button
          onClick={() => step(1)}
          aria-label="அடுத்த நிகழ்வு"
          className="w-9 h-9 rounded-full border border-[#d49b6a]/40 bg-[#160a04] text-[#d49b6a] hover:bg-[#d49b6a] hover:text-[#160a04] transition-all flex items-center justify-center shadow-lg"
        >
          <CaretRight size={18} weight="bold" />
        </button>
      </div>
    </div>
  );
}
