'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface RecompileTextProps extends React.HTMLAttributes<HTMLElement> {
  en: string;
  ta: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div' | 'a' | 'button' | 'strong';
  speed?: number;
}

function getGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    try {
      const segmenter = new Intl.Segmenter('ta', { granularity: 'grapheme' });
      return Array.from(segmenter.segment(text), (s) => s.segment);
    } catch {
      // fallback
    }
  }
  return Array.from(text);
}

export default function RecompileText({
  en,
  ta,
  as: Component = 'span',
  className = '',
  ...rest
}: RecompileTextProps) {
  const { lang } = useLanguage();
  const targetText = lang === 'ta' ? ta : en;
  const [displayText, setDisplayText] = useState<string>(targetText);
  const [isCrossfading, setIsCrossfading] = useState(false);
  const isFirstMount = useRef(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Initial mount: load statically as English without any animation artifacts
    if (isFirstMount.current) {
      isFirstMount.current = false;
      setDisplayText(targetText);
      return;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const graphemes = getGraphemes(targetText);
    const total = graphemes.length;

    // For longer paragraphs and descriptions, use a smooth high-tech crossfade
    // to preserve paragraph height and avoid line wrapping reflow
    if (total > 45) {
      setIsCrossfading(true);
      const fadeTimeout = setTimeout(() => {
        setDisplayText(targetText);
        setIsCrossfading(false);
      }, 160);
      return () => clearTimeout(fadeTimeout);
    }

    // For titles, headings, nav items, and buttons:
    // Rapid cyber typewriter reveal with authentic target graphemes only (zero spelling errors)
    let step = 0;
    // Completes smoothly in ~10 steps (approx 220-250ms)
    const stepIncrement = Math.max(1, Math.ceil(total / 10));

    timerRef.current = setInterval(() => {
      step += stepIncrement;
      if (step >= total) {
        setDisplayText(targetText);
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        const revealed = graphemes.slice(0, step).join('');
        setDisplayText(`${revealed}▌`);
      }
    }, 22);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [targetText]);

  return React.createElement(
    Component,
    {
      className: `${className} ${isCrossfading ? 'opacity-30 blur-[0.5px] transition-all duration-150' : ''}`,
      ...rest,
    },
    displayText
  );
}
