'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { on } from '../hooks/useEventBus';
import { useStackOffset } from '../hooks/useBottomStack';
import { playSound } from './SoundManager';
import { NAV_LINKS } from './Navbar';
import RecompileText from './RecompileText';

const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];

const DIAL_ITEMS = NAV_LINKS;

export default function BottomNavCluster() {
  const [navCollapsed, setNavCollapsed] = useState(false);
  const [scrollUp, setScrollUp] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const playPillOffset = useStackOffset('play-pill');
  const hintOffset = useStackOffset('terminal-hint');
  const toastOffset = useStackOffset('egg-toast');
  const totalOffset = playPillOffset + hintOffset + toastOffset;

  useEffect(() => on<boolean>('navbar:collapsed', setNavCollapsed), []);

  useEffect(() => {
    let lastY = typeof window !== 'undefined' ? window.scrollY : 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 4) {
        setScrollUp(y < lastY);
        lastY = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const hamburgerPresent = navCollapsed;
  const rowVisible = scrollUp && hamburgerPresent;

  const toggleMenu = () => {
    playSound('chomp');
    setMenuOpen((v) => !v);
  };

  return (
    <>
      {menuOpen && (
        <div
          aria-hidden
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-[299]"
        />
      )}

      <AnimatePresence>
        {rowVisible && (
          <motion.div
            key="bottom-nav-cluster"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: -totalOffset }}
            exit={{ opacity: 0, y: 60 }}
            transition={{
              opacity: { duration: 0.35, ease: EASE },
              y: { type: 'spring', stiffness: 300, damping: 26 },
            }}
            className="fixed bottom-6 left-6 z-[300] flex items-center gap-3"
          >
            <AnimatePresence mode="popLayout">
              {hamburgerPresent && (
                <motion.div
                  key="hamburger"
                  layout
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.4 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 300, damping: 26 },
                    default: { type: 'spring', stiffness: 300, damping: 22 },
                  }}
                  className="relative"
                >
                  <button
                    onClick={toggleMenu}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    data-cursor="Menu"
                    className="group relative z-[301] w-12 h-12 rounded-full border border-[#d49b6a] bg-[#23150d]
                      flex flex-col items-center justify-center gap-1.5
                      hover:bg-[#d49b6a] transition-colors"
                  >
                    <motion.span
                      animate={{ width: menuOpen ? 14 : 18, rotate: menuOpen ? 8 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="h-[2px] bg-[#d49b6a] rounded-full group-hover:bg-[#23150d]"
                    />
                    <motion.span
                      animate={{ width: menuOpen ? 18 : 14, rotate: menuOpen ? -8 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="h-[2px] bg-[#d49b6a] rounded-full group-hover:bg-[#23150d]"
                    />
                  </button>

                  <AnimatePresence>
                    {menuOpen &&
                      DIAL_ITEMS.map((item, i) => (
                        <div
                          key={item.href}
                          className="absolute bottom-full left-0 mb-3 z-[300]"
                        >
                          <motion.div
                            initial={{ y: 16, opacity: 0, scale: 0.5 }}
                            animate={{
                              y: -((DIAL_ITEMS.length - 1 - i) * 44),
                              opacity: 1,
                              scale: 1,
                            }}
                            exit={{ y: 16, opacity: 0, scale: 0.5 }}
                            transition={{
                              type: 'spring',
                              stiffness: 300,
                              damping: 24,
                              delay: (DIAL_ITEMS.length - 1 - i) * 0.04,
                            }}
                          >
                            <Link
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              data-cursor={item.label}
                              className="block whitespace-nowrap rounded-full border border-[#d49b6a]/40 bg-[#23150d]
                                px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#d49b6a] shadow-lg
                                hover:bg-[#d49b6a] hover:text-[#23150d] transition-colors"
                            >
                              <RecompileText en={item.labelEn || item.label} ta={item.labelTa || item.label} />
                            </Link>
                          </motion.div>
                        </div>
                      ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
