'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { playSound } from '../components/SoundManager';

export type Language = 'en' | 'ta';

interface LanguageContextValue {
  lang: Language;
  isRecompiling: boolean;
  hasRecompiled: boolean;
  triggerRecompile: (toLang?: Language) => void;
  t: (en: string, ta: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  isRecompiling: false,
  hasRecompiled: false,
  triggerRecompile: () => {},
  t: (en, _) => en,
});

export const TAMIL_GLYPHS = 'அஆஇஈஉஊஎஏஐஒஓஔகஙசஞடணதநபமயரலவழளறனஃ௧௨௩௪௫௬௭௮௯௰';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Website loads strictly as English initially
  const [lang, setLang] = useState<Language>('en');
  const [isRecompiling, setIsRecompiling] = useState(false);
  const [hasRecompiled, setHasRecompiled] = useState(false);

  const performRecompile = useCallback((targetLang: Language) => {
    setIsRecompiling(true);
    playSound('keystroke');

    // Update language immediately so smooth reveal begins cleanly without delay
    setLang(targetLang);

    setTimeout(() => {
      playSound('play');
      setIsRecompiling(false);
      setHasRecompiled(true);
    }, 500);
  }, []);

  // When user enters the website, load in English, then automatically recompile into Tamil
  React.useEffect(() => {
    const timer = setTimeout(() => {
      performRecompile('ta');
    }, 1800);

    return () => clearTimeout(timer);
  }, [performRecompile]);

  const triggerRecompile = useCallback(
    (toLang?: Language) => {
      const next = toLang ?? (lang === 'en' ? 'ta' : 'en');
      performRecompile(next);
    },
    [lang, performRecompile]
  );

  const t = useCallback(
    (en: string, ta: string) => {
      return lang === 'ta' ? ta : en;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, isRecompiling, hasRecompiled, triggerRecompile, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
