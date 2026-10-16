'use client';

import { useEffect } from 'react';

export default function ConsoleEgg() {
  useEffect(() => {
    console.log(
      "%cமக்கள் கல்வித் திட்டம் (KVIC & TCE)",
      'color:#d49b6a;font-weight:bold;font-size:22px;font-family:sans-serif;'
    );
    console.log(
      '%cLooking around, huh? Try the Konami code.',
      'color:#d49b6a;font-size:12px;line-height:1.6;font-family:monospace;'
    );
  }, []);

  return null;
}
