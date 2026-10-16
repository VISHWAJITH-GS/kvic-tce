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
  en: _en,
  ta,
  as: Component = 'span',
  className = '',
  ...rest
}: RecompileTextProps) {
  return (
    <Component className={className} {...rest}>
      {ta}
    </Component>
  );
}
