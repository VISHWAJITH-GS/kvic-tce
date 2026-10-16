'use client';

import { useState } from 'react';
import { CheckCircle } from '@phosphor-icons/react';
import type { EventItem } from './data';
import RecompileText from '../components/RecompileText';

const CTA_CLASS =
  'group flex items-center justify-center gap-3 w-full rounded-full bg-[#d49b6a] hover:bg-[#dfc6ab] text-[#23150d] font-clash font-bold uppercase tracking-[0.15em] text-sm py-3.5 transition-colors duration-300';

export default function RegisterAction({ event }: { event: EventItem }) {
  const [now] = useState(() => Date.now());
  const isCompleted = new Date(event.endDateTime).getTime() < now;

  if (isCompleted) {
    return (
      <div
        className="flex items-center justify-center gap-2.5 w-full rounded-full border border-[#d49b6a]/20
          text-[#d49b6a]/50 font-clash font-bold uppercase tracking-[0.15em] text-sm py-3.5"
      >
        <CheckCircle size={18} weight="bold" />
        <RecompileText en="Event Completed" ta="நிகழ்வு முடிவடைந்தது" />
      </div>
    );
  }

  return (
    <a
      href={event.registrationLink || 'https://www.tce.edu'}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="Register"
      className={CTA_CLASS}
    >
      <RecompileText en="Register Now" ta="பதிவு செய்க (Register Now)" />
    </a>
  );
}
