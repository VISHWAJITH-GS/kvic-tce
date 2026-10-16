'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import ContourBackdrop from '../components/ContourBackdrop';
import EventModal from './EventModal';
import { EVENTS_DATA, type GalleryEvent } from './eventsData';
import { useLanguage } from '../context/LanguageContext';
import RecompileText from '../components/RecompileText';

// Dynamic import with SSR disabled for WebGL canvas
const CircularGallery = dynamic(() => import('./CircularGallery'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] flex items-center justify-center text-[#d49b6a]/60 text-sm">
      Loading 3D Gallery...
    </div>
  ),
});

export default function EventsContent({ events }: { events?: any } = {}) {
  const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null);
  const { language } = useLanguage();
  const isEn = language === 'en';

  return (
    <main className="relative min-h-[100dvh] bg-[#23150d] text-[#dfc6ab] overflow-x-hidden pt-28 sm:pt-36 pb-20">
      {/* Background */}
      <ContourBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          {/* Decorative ornament */}
          <div className="flex justify-center items-center gap-3 mb-4 text-[#d49b6a]">
            <span>✦</span>
            <span className="text-lg">◈</span>
            <span>✦</span>
          </div>

          <h1 className="font-clash font-bold text-3xl sm:text-5xl md:text-6xl text-white mb-3 tracking-tight">
            <RecompileText
              en="Flagship Competitions & Events"
              ta="நடைபெறும் போட்டிகள்"
            />
          </h1>

          <div className="flex items-center justify-center gap-4 my-4 max-w-xs mx-auto">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d49b6a]" />
            <span className="text-[#d49b6a] text-sm">◆</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d49b6a]" />
          </div>

          <p className="text-[#dfc6ab]/75 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            <RecompileText
              en="Select any competition to view the official topics, rules, and register for participation."
              ta="போட்டியை தேர்வு செய்து கிளிக் செய்யுங்கள் — விதிமுறைகள் மற்றும் பதிவு செய்வதற்கான பக்கம் திறக்கும்."
            />
          </p>

          <div className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-[#d49b6a]/40 bg-[#160a04]/90 px-5 py-2.5 shadow-lg">
            <span className="text-[#d49b6a] text-sm">★</span>
            <p className="text-xs sm:text-sm font-semibold text-[#d49b6a]">
              <RecompileText
                en="E-Certificates will be awarded to all participants; prizes for winners."
                ta="அனைத்து பங்கேற்பாளர்களுக்கும் E-Certificate வழங்கப்படும்; வெற்றியாளர்களுக்கு பரிசு வழங்கப்படும்."
              />
            </p>
          </div>
        </motion.div>

        {/* WebGL Circular Gallery */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="w-full mb-10"
        >
          <CircularGallery
            items={EVENTS_DATA}
            bend={1.2}
            textColor="#d49b6a"
            borderRadius={0.05}
            onEventClick={setSelectedEvent}
          />
        </motion.div>

        {/* Quick Access Event Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto"
        >
          {EVENTS_DATA.map((event, i) => (
            <button
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="group flex items-center justify-between gap-3 px-5 py-3.5 bg-[#160a04]/90 text-[#dfc6ab] rounded-xl border border-[#d49b6a]/30 hover:border-[#d49b6a] hover:bg-[#23150d] transition-all duration-200 shadow-md hover:shadow-[#d49b6a]/10"
            >
              <span className="w-6 h-6 rounded-full bg-[#d49b6a]/20 text-[#d49b6a] text-xs font-bold flex items-center justify-center shrink-0 group-hover:bg-[#d49b6a] group-hover:text-[#160a04] transition-colors">
                {i + 1}
              </span>
              <span className="text-sm font-semibold text-white/90 group-hover:text-white">
                {isEn ? event.titleEn : event.titleTa}
              </span>
              <span className="text-[#d49b6a] text-xs font-bold ml-1 transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          ))}
        </motion.div>
      </div>

      {/* Event Details Modal */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </main>
  );
}
