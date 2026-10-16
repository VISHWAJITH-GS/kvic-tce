'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CalendarBlank,
  CurrencyInr,
  Envelope,
  GraduationCap,
  MapPin,
  Phone,
  Sparkle,
  Ticket,
  UsersThree,
} from '@phosphor-icons/react';
import { formatEventWindow, posterUrl, type EventItem } from './data';
import { useLenis } from '../components/SmoothScrolling';
import RegisterAction from './RegisterAction';
import RecompileText from '../components/RecompileText';
import { useLanguage } from '../context/LanguageContext';

function MetaRow({ icon, label, value }: { icon: React.ReactNode; label: React.ReactNode; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 min-w-0">
      <span className="text-[#d49b6a] shrink-0 mt-0.5">{icon}</span>
      <div className="flex flex-col min-w-0">
        <span className="font-terminal text-[9px] uppercase tracking-[0.2em] text-[#d49b6a]/40">{label}</span>
        <span className="text-white text-xs sm:text-sm font-semibold truncate">{value}</span>
      </div>
    </div>
  );
}

export default function EventModal({
  event,
  onClose,
}: {
  event: EventItem | null;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const lenis = useLenis();
  const [flash, setFlash] = useState(true);

  useEffect(() => {
    if (!event) return;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 220);
    return () => clearTimeout(t);
  }, [event]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    lenis?.stop();
    const html = document.documentElement;
    const body = document.body;
    const oh = html.style.overflow;
    const ob = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      window.removeEventListener('keydown', onKey);
      html.style.overflow = oh;
      body.style.overflow = ob;
    };
  }, [lenis, onClose]);

  if (!event) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[600] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      data-no-context-menu
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        onContextMenu={(e) => e.preventDefault()}
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 320, damping: 30 }}
        className="relative rounded-xl overflow-hidden border border-[#d49b6a]/25 bg-[#140b06]
          w-full max-w-2xl max-h-[88dvh] flex flex-col"
        style={{ boxShadow: '0 0 0 1px rgba(212, 155, 106,0.15), 0 40px 100px rgba(0,0,0,0.85)' }}
      >
        <div className="relative flex items-center px-4 py-2.5 bg-[#1a0f09] border-b border-[#d49b6a]/10 select-none shrink-0">
          <button
            onClick={onClose}
            aria-label="Close"
            data-cursor="Close"
            className="w-[12px] h-[12px] rounded-full bg-[#FF5F56] hover:bg-[#FF5F56]/80 transition-colors shrink-0"
          />
          <span className="absolute left-1/2 -translate-x-1/2 font-terminal text-[10px] uppercase tracking-[0.2em] text-[#d49b6a]/50 truncate max-w-[70%]">
            {event.id}.sh · details
          </span>
        </div>

        <div className="flex gap-4 sm:gap-5 px-5 sm:px-7 pt-6 sm:pt-7 shrink-0">
          <div className="relative w-24 sm:w-32 md:w-36 aspect-[3/4] shrink-0 overflow-hidden rounded-md border border-[#d49b6a]/15">
            <img
              src={posterUrl(event.posterPath)}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div aria-hidden className="terminal-scanlines opacity-25" />
            {flash && (
              <motion.div
                aria-hidden
                initial={{ opacity: 0.85 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute inset-0 bg-white pointer-events-none"
              />
            )}
          </div>

          <div className="flex flex-col justify-center gap-2 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-terminal text-[10px] uppercase tracking-[0.2em] text-[#d49b6a]/50">
                <RecompileText en={event.clubNameEn || event.clubName} ta={event.clubNameTa || event.clubName} />
              </span>
              {event.isSpecialEvent && (
                <span className="flex items-center gap-1 rounded-full bg-[#d49b6a] px-2 py-0.5">
                  <Sparkle size={9} weight="fill" className="text-[#23150d]" />
                  <span className="font-bold uppercase tracking-[0.15em] text-[8px] text-[#23150d]">
                    <RecompileText en="Flagship" ta="முக்கிய நிகழ்வு" />
                  </span>
                </span>
              )}
            </div>
            <h2 className="font-clash font-bold text-[#dfc6ab] text-xl sm:text-2xl md:text-3xl leading-tight">
              <RecompileText en={event.eventNameEn || event.eventName} ta={event.eventNameTa || event.eventName} />
            </h2>
          </div>
        </div>

        <div className="terminal-scroll flex-1 min-h-0 overflow-y-auto px-5 sm:px-7 py-4" data-lenis-prevent>
          <div className="text-[#dfc6ab]/90 text-sm sm:text-[15px] leading-relaxed whitespace-pre-line font-sans">
            <RecompileText
              en={event.longDescriptionEn || event.longDescription}
              ta={event.longDescriptionTa || event.longDescription}
            />
          </div>
        </div>

        <div className="px-5 sm:px-7 pb-6 sm:pb-7 shrink-0">
          <div className="grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-y-5 py-5 border-y border-[#d49b6a]/10 mb-6">
            <MetaRow
              icon={<CalendarBlank size={15} weight="bold" />}
              label={<RecompileText en="When" ta="நேரம்" />}
              value={formatEventWindow(event.startDateTime, event.endDateTime, lang)}
            />
            <MetaRow
              icon={<MapPin size={15} weight="bold" />}
              label={<RecompileText en="Venue" ta="இடம்" />}
              value={<RecompileText en={event.eventVenueEn || event.eventVenue} ta={event.eventVenueTa || event.eventVenue} />}
            />
            <MetaRow
              icon={<UsersThree size={15} weight="bold" />}
              label={<RecompileText en="Participation" ta="பங்கேற்பு" />}
              value={<RecompileText en={event.participationTypeEn || event.participationType} ta={event.participationTypeTa || event.participationType} />}
            />
            <MetaRow
              icon={<CurrencyInr size={15} weight="bold" />}
              label={<RecompileText en="Entry Fee" ta="கட்டணம்" />}
              value={<RecompileText en="Free Entry" ta="இலவசம் (Free)" />}
            />
            <MetaRow
              icon={<Ticket size={15} weight="bold" />}
              label={<RecompileText en="Event Type" ta="நிகழ்வு வகை" />}
              value={<RecompileText en={event.eventTypeEn || event.eventType} ta={event.eventTypeTa || event.eventType} />}
            />
            <MetaRow
              icon={<GraduationCap size={15} weight="bold" />}
              label={<RecompileText en="Open To" ta="அனுமதி" />}
              value={<RecompileText en={event.eventForEn || event.eventFor} ta={event.eventForTa || event.eventFor} />}
            />
          </div>

          {event.facultyCoordName && (
            <div className="flex flex-col gap-2 mb-6">
              <span className="font-terminal text-[9px] uppercase tracking-[0.2em] text-[#d49b6a]/40">
                <RecompileText en="Event Coordinator" ta="நிகழ்வு ஒருங்கிணைப்பாளர்" />
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="text-[#dfc6ab] text-sm font-semibold">
                  <RecompileText en="KVIC & TCE Event Coordinator" ta={event.facultyCoordName} />
                </span>
                {event.facultyCoordEmail && (
                  <a href={`mailto:${event.facultyCoordEmail}`} data-cursor="Email" className="flex items-center gap-1.5 text-[#d49b6a]/70 hover:text-[#d49b6a] text-xs transition-colors">
                    <Envelope size={13} weight="bold" />
                    {event.facultyCoordEmail}
                  </a>
                )}
                {event.facultyCoordMobile && (
                  <a href={`tel:${event.facultyCoordMobile}`} data-cursor="Call" className="flex items-center gap-1.5 text-[#d49b6a]/70 hover:text-[#d49b6a] text-xs transition-colors">
                    <Phone size={13} weight="bold" />
                    {event.facultyCoordMobile}
                  </a>
                )}
              </div>
            </div>
          )}

          <RegisterAction event={event} />
        </div>
      </motion.div>
    </motion.div>
  );
}
