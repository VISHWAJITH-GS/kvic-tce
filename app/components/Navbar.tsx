'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { List } from '@phosphor-icons/react';
import gsap from 'gsap';
import { emit } from '../hooks/useEventBus';
import { useLenis } from './SmoothScrolling';
import { useLanguage } from '../context/LanguageContext';
import RecompileText from './RecompileText';

export const NAV_LINKS = [
  { href: '/about', labelEn: 'About', labelTa: 'அறிமுகம்', label: 'About' },
  { href: '/events', labelEn: 'Events', labelTa: 'நிகழ்வுகள்', label: 'Events' },
];

function TerminalMenu({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
  const routes = NAV_LINKS.map((l) => ({ href: l.href, labelEn: l.labelEn, labelTa: l.labelTa }));

  return (
    <div
      className="relative flex h-full flex-col px-7 font-terminal text-[#dfc6ab]
        pt-[calc(env(safe-area-inset-top,0px)+1.25rem)]
        pb-[calc(env(safe-area-inset-bottom,0px)+1.75rem)]"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        data-cursor="Close"
        className="-mr-1 shrink-0 self-end px-1 py-2 text-lg tracking-[0.35em] text-[#d49b6a]
          transition-colors hover:text-[#dfc6ab]"
      >
        [&thinsp;X&thinsp;]
      </button>

      <nav
        data-lenis-prevent
        className="terminal-scroll -mx-7 mt-9 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-7 pb-4"
      >
        {routes.map((r, i) => {
          const active = pathname === r.href;
          return (
            <Link
              key={r.href}
              href={r.href}
              onClick={onClose}
              data-cursor={r.labelEn}
              className="group relative py-3.5"
            >
              <span
                aria-hidden
                className={`absolute -left-7 top-0 h-full w-[3px] bg-[#d49b6a] transition-opacity duration-200 ${
                  active ? 'opacity-100' : 'opacity-0'
                }`}
              />
              <span
                className={`block font-clash text-[2.1rem] font-bold lowercase leading-[1.04] tracking-tight
                  transition-transform duration-200 group-hover:translate-x-1.5 sm:text-[2.6rem] ${
                    active ? 'text-[#d49b6a]' : 'text-[#dfc6ab]'
                  }`}
              >
                <RecompileText en={r.labelEn} ta={r.labelTa} />
              </span>
              <span className="mt-1 block text-[11px] tracking-wide text-[#d49b6a]/35">
                {String(i + 1).padStart(2, '0')} &nbsp; cd&nbsp;~{r.href}
                {active && <span className="terminal-cursor ml-1 text-[#d49b6a]">_</span>}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 pt-6">
        <p className="text-sm text-[#d49b6a]/80">
          <span className="text-[#d49b6a]">$</span>{' '}
          <span className="terminal-cursor text-[#d49b6a]">▋</span>
        </p>
      </div>
    </div>
  );
}

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  const menuPanelRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();

  const openMenu = () => {
    setMenuOpen(true);

    gsap.fromTo(
      menuPanelRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.28, ease: 'power2.out', pointerEvents: 'auto' }
    );
  };

  const closeMenu = () => {
    gsap.set(menuPanelRef.current, { pointerEvents: 'none' });

    gsap.to(menuPanelRef.current, {
      opacity: 0, duration: 0.22, ease: 'power2.in',
      onComplete: () => setMenuOpen(false),
    });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) closeMenu();
        emit('navbar:collapsed', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeMenu(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const color = pathname === '/' ? '#dfc6ab' : '#23150d';
    document.body.style.backgroundColor = color;
    document.documentElement.style.backgroundColor = color;
  }, [pathname]);

  const toggleMenu = () => menuOpen ? closeMenu() : openMenu();

  const handleMouseEnter = (index: number) => {
    const link = linkRefs.current[index];
    if (!link) return;
    const bar = link.querySelector<HTMLElement>('.nav-bar');
    if (!bar) return;
    gsap.killTweensOf(bar);
    gsap.fromTo(bar, { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.3, ease: 'power2.out' });
    gsap.to(link, { color: '#d49b6a', duration: 0.2, ease: 'power1.out' });
  };

  const handleMouseLeave = (index: number) => {
    const link = linkRefs.current[index];
    if (!link) return;
    const bar = link.querySelector<HTMLElement>('.nav-bar');
    if (!bar) return;
    gsap.killTweensOf(bar);
    gsap.to(bar, { scaleX: 0, transformOrigin: 'right center', duration: 0.25, ease: 'power2.in' });
    gsap.to(link, { color: '#ffffff', duration: 0.2, ease: 'power1.in' });
  };

  return (
    <>
      <nav
        ref={navRef}
        className="relative z-50 mx-auto mt-3 sm:mt-5 w-[calc(100%-24px)]
          xl:w-[88%] xl:max-w-[1320px]
          flex items-center justify-between bg-[#23150d] text-white shadow-xl
          py-3 md:py-5 px-4 xl:px-8 rounded-xl xl:rounded-2xl"
      >
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
          <a
            href="https://www.tce.edu"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            data-cursor="TCE Madurai"
            className="shrink-0 flex items-center"
            title="Thiagarajar College of Engineering, Madurai"
          >
            <img
              src="/tce-logo.png"
              alt="Thiagarajar College of Engineering"
              className="object-contain block h-8 w-auto sm:h-10 md:h-11 drop-shadow-sm"
            />
          </a>
          <a
            href="https://www.kvic.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            data-cursor="KVIC India"
            className="shrink-0 flex items-center bg-white rounded-md p-1 shadow-sm hover:opacity-90 transition-opacity"
            title="Khadi and Village Industries Commission"
          >
            <img
              src="/kvic-logo.png"
              alt="Khadi and Village Industries Commission"
              className="object-contain block h-6 w-auto sm:h-8 md:h-9"
            />
          </a>
          <span
            aria-hidden
            className="shrink-0 w-[3px] h-4 sm:h-5 rounded-full bg-gradient-to-b from-white/80 via-[#dfc6ab] to-[#d49b6a]"
          />
          <Link
            href="/"
            onClick={closeMenu}
            data-cursor="Homepage"
            className="flex flex-col justify-center"
          >
            <span className="font-clash font-bold whitespace-nowrap text-white hover:text-[#d49b6a] transition-colors duration-200 text-sm sm:text-base md:text-lg lg:text-xl tracking-wide leading-tight">
              <RecompileText en="PEOPLE'S EDUCATION PROGRAMME" ta="மக்கள் கல்வித் திட்டம்" />
            </span>
            <span className="text-[10px] sm:text-xs text-[#d49b6a]/80 font-medium tracking-wider uppercase leading-none hidden sm:block">
              Thiagarajar College of Engineering
            </span>
          </Link>
        </div>

        <div className="hidden xl:flex items-center gap-4 lg:gap-5">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              ref={(el) => { linkRefs.current[i] = el; }}
              onMouseEnter={() => handleMouseEnter(i)}
              onMouseLeave={() => handleMouseLeave(i)}
              data-cursor={link.labelEn}
              className="relative text-white font-semibold uppercase cursor-pointer
                text-sm tracking-wide lg:text-base lg:tracking-wider"
              style={{ textDecoration: 'none' }}
            >
              <RecompileText en={link.labelEn} ta={link.labelTa} />
              <span
                className="nav-bar absolute left-0 -bottom-1 w-full h-[2px] bg-[#d49b6a]"
                style={{ transform: 'scaleX(0)', transformOrigin: 'left center', display: 'block' }}
              />
            </a>
          ))}
        </div>

        <button
          onClick={toggleMenu}
          className="xl:hidden -mr-1 p-1.5 text-[#d49b6a] transition-colors hover:text-[#dfc6ab]"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <List size={28} />
        </button>
      </nav>

      <div
        ref={menuPanelRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 310,
          opacity: 0,
          pointerEvents: 'none',
        }}
        className="xl:hidden bg-[#23150d]"
      >
        <div aria-hidden className="terminal-scanlines opacity-[0.12]" />
        <TerminalMenu
          pathname={pathname}
          onClose={closeMenu}
        />
      </div>
    </>
  );
};

export default Navbar;
