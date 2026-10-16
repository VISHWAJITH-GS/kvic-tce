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
  lang: 'ta',
  isRecompiling: false,
  hasRecompiled: true,
  triggerRecompile: () => {},
  t: (_, ta) => ta,
});

export const TAMIL_GLYPHS = 'அஆஇஈஉஊஎஏஐஒஓஔகஙசஞடணதநபமயரலவழளறனஃ௧௨௩௪௫௬௭௮௯௰';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Website loads strictly in Tamil
  const [lang, setLang] = useState<Language>('ta');
  const [isRecompiling, setIsRecompiling] = useState(false);
  const [hasRecompiled, setHasRecompiled] = useState(true);

  const performRecompile = useCallback((targetLang: Language) => {
    setIsRecompiling(true);
    playSound('keystroke');

    setLang(targetLang);

    setTimeout(() => {
      playSound('play');
      setIsRecompiling(false);
      setHasRecompiled(true);
    }, 500);
  }, []);

  const triggerRecompile = useCallback(
    (toLang?: Language) => {
      const next = toLang ?? (lang === 'en' ? 'ta' : 'en');
      performRecompile(next);
    },
    [lang, performRecompile]
  );

  const t = useCallback(
    (_en: string, ta: string) => {
      return ta;
    },
    []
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
