'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, CalendarBlank, Clock, Chats, NotePencil } from '@phosphor-icons/react';
import type { GalleryEvent } from './eventsData';

const overlayVariants = {
  hidden: { opacity: 0, backdropFilter: 'blur(0px)' },
  visible: {
    opacity: 1,
    backdropFilter: 'blur(6px)',
    transition: { duration: 0.25, ease: 'easeOut' as const },
  },
  exit: {
    opacity: 0,
    backdropFilter: 'blur(0px)',
    transition: { duration: 0.2, ease: 'easeIn' as const },
  },
};

const modalVariants = {
  hidden: {
    opacity: 0,
    scale: 0.92,
    y: 36,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 280,
      damping: 26,
      mass: 0.9,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    y: 24,
    transition: { duration: 0.2, ease: 'easeInOut' as const },
  },
};

interface EventModalProps {
  event: GalleryEvent | null;
  onClose: () => void;
}

export default function EventModal({ event, onClose }: EventModalProps) {

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  useEffect(() => {
    if (event) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [event]);

  if (!event) return null;

  const title = event.titleTa || event.title;
  const topics = event.topics;
  const rules = event.rules;
  const evaluation = event.evaluation;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[500] flex items-center justify-center p-3 sm:p-5 md:p-8 bg-black/80 backdrop-blur-sm overflow-y-auto"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
      >
        <motion.div
          className="relative w-full max-w-4xl max-h-[92svh] md:max-h-[88vh] overflow-hidden bg-[#180d07] rounded-2xl shadow-2xl border border-[#d49b6a]/40 text-[#dfc6ab] flex flex-col"
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 text-[#d49b6a] hover:text-white text-2xl leading-none w-10 h-10 flex items-center justify-center rounded-full bg-[#23150d]/90 border border-[#d49b6a]/40 hover:bg-[#d49b6a] hover:text-[#23150d] transition-all"
            aria-label="மூடுக"
          >
            ×
          </button>

          <div className="grid md:grid-cols-[minmax(260px,0.85fr)_1fr] flex-1 overflow-hidden">
            {/* Left visual card panel */}
            <div className="relative min-h-[220px] md:min-h-full bg-[#23150d] border-b md:border-b-0 md:border-r border-[#d49b6a]/20 flex flex-col justify-end p-6">
              <img
                src={event.image}
                alt={title}
                className="absolute inset-0 w-full h-full object-cover opacity-35"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#180d07] via-[#180d07]/70 to-transparent" />

              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-[#d49b6a]/20 border border-[#d49b6a]/40 text-[#d49b6a] text-xs font-bold uppercase tracking-wider mb-2">
                  மதுரை TCE & KVIC
                </span>
                <h2 className="text-white text-xl sm:text-2xl font-clash font-bold leading-tight mb-2">
                  {title}
                </h2>
                <p className="text-xs text-[#dfc6ab]/70 flex items-center gap-1.5">
                  <MapPin size={13} weight="bold" className="text-[#d49b6a] shrink-0" />
                  <span>{event.venue}</span>
                </p>
                <p className="text-xs text-[#d49b6a] font-semibold mt-1 flex items-center gap-1.5">
                  <CalendarBlank size={13} weight="bold" className="shrink-0" />
                  <span>{event.date}</span>
                </p>
              </div>
            </div>

            {/* Right details panel */}
            <div className="flex flex-col flex-1 overflow-hidden bg-[#160a04]/90">
              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5">
                {/* Key Meta Badges */}
                {(event.duration || event.language || event.wordLimit) && (
                  <div className="flex flex-wrap gap-2 pb-1">
                    {event.duration && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d49b6a]/15 border border-[#d49b6a]/30 text-[#d49b6a] text-xs font-semibold">
                        <Clock size={14} weight="bold" className="shrink-0" />
                        <span>{event.duration}</span>
                      </span>
                    )}
                    {event.language && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d49b6a]/15 border border-[#d49b6a]/30 text-[#d49b6a] text-xs font-semibold">
                        <Chats size={14} weight="bold" className="shrink-0" />
                        <span>{event.language}</span>
                      </span>
                    )}
                    {event.wordLimit && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d49b6a]/15 border border-[#d49b6a]/30 text-[#d49b6a] text-xs font-semibold">
                        <NotePencil size={14} weight="bold" className="shrink-0" />
                        <span>{event.wordLimit}</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Topics */}
                {topics && topics.length > 0 && (
                  <div>
                    <h3 className="flex items-center gap-2 text-[#d49b6a] font-bold text-sm sm:text-base mb-3 uppercase tracking-wider">
                      <span>◆</span> தலைப்புகள்
                    </h3>
                    <ul className="space-y-2">
                      {topics.map((topic, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#dfc6ab]/90 leading-relaxed">
                          <span className="text-[#d49b6a] mt-0.5 shrink-0 font-bold">›</span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="h-px bg-gradient-to-r from-transparent via-[#d49b6a]/30 to-transparent my-3" />

                {/* Rules */}
                {rules && rules.length > 0 && (
                  <div>
                    <h3 className="flex items-center gap-2 text-[#d49b6a] font-bold text-sm sm:text-base mb-3 uppercase tracking-wider">
                      <span>◆</span> விதிமுறைகள்
                    </h3>
                    <ul className="space-y-2.5">
                      {rules.map((rule, i) => {
                        const isFeeRule = rule.includes('கட்டணம்');
                        return (
                          <li
                            key={i}
                            className={`flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed ${
                              isFeeRule
                                ? 'font-bold text-[#d49b6a] bg-[#d49b6a]/15 border border-[#d49b6a]/40 rounded-lg p-2.5'
                                : 'text-[#dfc6ab]/85'
                            }`}
                          >
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#d49b6a]/20 text-[#d49b6a] text-xs font-bold shrink-0 mt-0.5">
                              {i + 1}
                            </span>
                            <span>{rule}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {/* Evaluation Criteria */}
                {evaluation && evaluation.length > 0 && (
                  <>
                    <div className="h-px bg-gradient-to-r from-transparent via-[#d49b6a]/30 to-transparent my-3" />
                    <div>
                      <h3 className="flex items-center gap-2 text-[#d49b6a] font-bold text-sm sm:text-base mb-3 uppercase tracking-wider">
                        <span>◆</span> மதிப்பீட்டு அளவுகோல்கள்
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {evaluation.map((item, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-[#23150d] border border-[#d49b6a]/35 rounded-full text-[#dfc6ab] text-xs font-medium"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Floating register button at bottom */}
              <div className="p-4 sm:p-5 border-t border-[#d49b6a]/20 bg-[#1a0c05] flex items-center justify-between gap-4">
                <span className="text-xs text-[#dfc6ab]/70 hidden sm:inline">
                  அனைவருக்கும் E-சான்றிதழ் வழங்கப்படும்
                </span>
                <motion.a
                  href={event.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#d49b6a] text-[#23150d] font-bold text-sm sm:text-base px-7 py-3 rounded-xl shadow-lg hover:bg-[#e2aa7a] transition-colors"
                >
                  <span>பதிவு செய்ய</span>
                  <span>→</span>
                </motion.a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
