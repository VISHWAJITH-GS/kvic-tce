'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import Countdown from './Countdown';
import { playSound } from './SoundManager';
import { markEggFound, HOME_EGG_KEY } from '../hooks/useEggsFound';
import { useLanguage } from '../context/LanguageContext';
import RecompileText from './RecompileText';

const EN_TITLE = "PEOPLE'S EDUCATION PROGRAMME";
const TA_TITLE = "மக்கள் கல்வித் திட்டம்";

const REPLAY_TRIGGER_COUNT = 5;
const FLASH_VISIBLE_MS = 2400;

const Header = () => {
  const { lang, triggerRecompile } = useLanguage();
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLParagraphElement>(null);
  const countdownRef = useRef<HTMLDivElement>(null);
  const clicksRef = useRef(0);
  const [flash, setFlash] = useState<string | null>(null);

  const handleTitleClick = useCallback(() => {
    clicksRef.current += 1;
    triggerRecompile();

    if (clicksRef.current === REPLAY_TRIGGER_COUNT) {
      markEggFound(HOME_EGG_KEY);
      playSound('toggle');
      setFlash('Thiagarajar College of Engineering · மக்கள் கல்வித் திட்டம்');
      setTimeout(() => setFlash(null), FLASH_VISIBLE_MS);
    }
  }, [triggerRecompile]);

  // Initial enter animations
  useLayoutEffect(() => {
    const h1 = h1Ref.current;
    const line = lineRef.current;
    const theme = themeRef.current;
    const date = dateRef.current;
    const countdown = countdownRef.current;
    if (!h1 || !line || !theme || !date || !countdown) return;

    gsap.fromTo(
      h1,
      { y: -30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
    );

    gsap.fromTo(
      [line, theme],
      { y: 24, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out', delay: 0.2 }
    );

    gsap.fromTo(
      [date, countdown],
      { y: 24, opacity: 0, filter: 'blur(6px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, stagger: 0.2, ease: 'power3.out', delay: 0.4 }
    );
  }, []);

  return (
    <section className="home-hero-text relative flex flex-col overflow-hidden bg-[#dfc6ab]">
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center
        px-4 sm:px-6
        pt-4 sm:pt-6 md:pt-8 lg:pt-10
        pb-16 sm:pb-24 md:pb-32 lg:pb-40">

        <div className="relative pb-4 sm:pb-5 md:pb-6 mb-14 sm:mb-16 md:mb-20">
          <h1
            ref={h1Ref}
            onClick={handleTitleClick}
            data-cursor="Recompile to Change the Language"
            className="font-clash font-bold leading-none text-center text-[#2e1b12] whitespace-nowrap
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl cursor-pointer select-none transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <RecompileText en={EN_TITLE} ta={TA_TITLE} />
          </h1>

          <div
            ref={lineRef}
            className="absolute left-0 right-0 bottom-0 h-1 sm:h-[4px] md:h-1 bg-[#2e1b12] opacity-0"
          />

          <div className="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none">
            <div className="translate-y-1/2">
              <div
                ref={themeRef}
                className="opacity-0 bg-[#2e1b12] px-3 sm:px-5 md:px-6 py-1.5 sm:py-2 md:py-2.5 shadow-xl rounded-sm text-center max-w-[94vw]"
              >
                <RecompileText
                  as="p"
                  en="Khadi and Village Industries Commission (KVIC) & Thiagarajar College of Engineering, Madurai"
                  ta="கதர் மற்றும் கிராமத் தொழில்கள் ஆணையம் (KVIC) & மதுரை தியாகராசர் பொறியியற் கல்லூரி"
                  className="font-clash font-bold uppercase whitespace-nowrap text-[#dfc6ab] tracking-[0.08em] sm:tracking-[0.14em]
                    text-[10px] sm:text-xs md:text-sm lg:text-[15px] leading-none translate-y-[1px]"
                />
              </div>
            </div>
          </div>
        </div>

        <p
          ref={dateRef}
          className="font-bold text-[#2e1b12] opacity-0
            tracking-[0.12em] sm:tracking-[0.15em]
            text-xs sm:text-sm md:text-base xl:text-lg text-center"
        >
          <RecompileText
            en="“Conquer stage fright! Make pen your weapon!” · 2026-2027"
            ta="“மேடை அச்சம் தவிர்! பேனாவை ஆயுதமாக்கு!” · 2026-2027"
          />
        </p>

        <div
          ref={countdownRef}
          className="w-full flex justify-center opacity-0
            mt-4 sm:mt-5 md:mt-6
            mb-6 sm:mb-8 md:mb-12
            px-2 sm:px-4"
        >
          <Countdown targetDate="2026-09-03T09:30:00" />
        </div>
      </div>

      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: -16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="fixed top-[14%] left-1/2 -translate-x-1/2 z-[999996] bg-[#23150d] text-[#d49b6a]
              font-clash font-bold text-base px-6 py-3.5 rounded-full border border-[#d49b6a]/40
              flex items-center gap-2.5 whitespace-nowrap"
            style={{ boxShadow: '0 0 40px rgba(212, 155, 106,0.35), 0 20px 60px rgba(0,0,0,0.5)' }}
          >
            <motion.span
              className="text-xl"
              animate={{ rotate: [0, -12, 12, -8, 0] }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
            >
              💻
            </motion.span>
            {flash}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Header;
