'use client';

import { CalendarBlank, MapPin, Sparkle } from '@phosphor-icons/react';
import { formatEventWindow, posterUrl, type EventListItem } from './data';
import RecompileText from '../components/RecompileText';
import { useLanguage } from '../context/LanguageContext';

export default function EventCard({
  event,
  onOpen,
  className = 'w-[420px] sm:w-[540px] h-[260px] sm:h-[320px] shrink-0',
}: {
  event: EventListItem;
  onOpen: (event: EventListItem) => void;
  className?: string;
}) {
  const { lang } = useLanguage();

  return (
    <button
      onClick={() => onOpen(event)}
      data-cursor="View"
      className={`group relative flex text-left overflow-hidden rounded-lg
        border border-[#d49b6a]/30 bg-[#140b06] transition-colors duration-300 hover:border-[#d49b6a]/60 ${className}`}
      style={{ boxShadow: '0 0 0 1px rgba(212, 155, 106,0.12), 0 24px 60px rgba(0,0,0,0.45), 0 0 50px rgba(212, 155, 106,0.10)' }}
    >
      <div className="relative h-full w-[150px] sm:w-[200px] shrink-0 overflow-hidden">
        <img
          src={posterUrl(event.posterPath)}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div aria-hidden className="terminal-scanlines opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {event.isSpecialEvent && (
          <div className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-[#d49b6a] px-2.5 py-1">
            <Sparkle size={11} weight="fill" className="text-[#23150d]" />
            <span className="font-bold uppercase tracking-[0.15em] text-[9px] text-[#23150d]">
              <RecompileText en="Flagship" ta="முக்கிய நிகழ்வு" />
            </span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0 flex flex-col justify-between p-4 sm:p-5">
        <div className="flex flex-col gap-1.5">
          <span className="font-terminal text-[9px] uppercase tracking-[0.2em] text-[#d49b6a]/50 truncate">
            <RecompileText en={event.clubNameEn || event.clubName} ta={event.clubNameTa || event.clubName} />
          </span>
          <h3 className="font-clash font-bold text-[#dfc6ab] text-xl sm:text-2xl leading-tight line-clamp-2">
            <RecompileText en={event.eventNameEn || event.eventName} ta={event.eventNameTa || event.eventName} />
          </h3>
          <p className="text-[#d49b6a]/70 text-sm leading-relaxed line-clamp-3 mt-1">
            <RecompileText en={event.shortDescriptionEn || event.shortDescription} ta={event.shortDescriptionTa || event.shortDescription} />
          </p>
        </div>

        <div className="flex flex-col gap-1.5 pt-3 border-t border-[#d49b6a]/10">
          <div className="flex items-center gap-2 text-[#d49b6a]/60 text-xs min-w-0">
            <CalendarBlank size={13} weight="bold" className="shrink-0" />
            <span className="truncate">{formatEventWindow(event.startDateTime, event.endDateTime, lang)}</span>
          </div>
          <div className="flex items-center gap-2 text-[#d49b6a]/60 text-xs min-w-0">
            <MapPin size={13} weight="bold" className="shrink-0" />
            <span className="truncate">
              <RecompileText en={event.eventVenueEn || event.eventVenue} ta={event.eventVenueTa || event.eventVenue} />
            </span>
          </div>
          <div className="flex items-center justify-end">
            <span className="font-clash font-bold text-[#d49b6a] text-sm">
              <RecompileText en="Free Entry" ta="இலவசம் (Free)" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
