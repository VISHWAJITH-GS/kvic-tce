'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'motion/react';
import { Scroll, Briefcase, Bank, Flag, MapPin, MicrophoneStage, Article, Clock, Chats, NotePencil, Sparkle } from '@phosphor-icons/react';
import ContourBackdrop from '../components/ContourBackdrop';
import EventModal from './EventModal';
import { EVENTS_DATA, type GalleryEvent } from './eventsData';

// Dynamic import with SSR disabled for WebGL canvas
const CircularGallery = dynamic(() => import('./CircularGallery'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[400px] flex items-center justify-center text-[#d49b6a]/60 text-sm">
      3D கேலரி ஏற்றப்படுகிறது...
    </div>
  ),
});

const OBJECTIVES = [
  {
    icon: Scroll,
    title: 'காதியின் வரலாறு & சிறப்புகள்',
    desc: 'காதியின் வரலாறு மற்றும் சிறப்புகளை மாணவர்களுக்கு எடுத்துரைத்தல்.',
  },
  {
    icon: Briefcase,
    title: 'கிராமப்புறத் தொழில் & தொழில்முனைவு',
    desc: 'கிராமப்புறத் தொழில்கள் மற்றும் தொழில்முனைவோரை ஊக்குவித்தல்.',
  },
  {
    icon: Bank,
    title: 'KVIC முக்கியத் திட்டங்கள்',
    desc: 'KVIC அமைப்பின் முக்கியத் திட்டங்களை அறிமுகப்படுத்துதல்.',
  },
  {
    icon: Flag,
    title: 'சுதேசி & தற்சார்பு இந்தியா',
    desc: 'சுதேசி கொள்கை மற்றும் தற்சார்பு இந்தியாவின் முக்கியத்துவத்தை உணர்த்துதல்.',
  },
];

export default function EventsContent({ events: _events }: { events?: any } = {}) {
  const [selectedEvent, setSelectedEvent] = useState<GalleryEvent | null>(null);

  const speechEvent = EVENTS_DATA.find((e) => e.id === 'speech-competition') || EVENTS_DATA[0];
  const essayEvent = EVENTS_DATA.find((e) => e.id === 'essay-competition') || EVENTS_DATA[1];

  return (
    <main className="relative min-h-[100dvh] bg-[#23150d] text-[#dfc6ab] overflow-x-hidden pt-28 sm:pt-36 pb-24">
      {/* Background Contour Canvas */}
      <ContourBackdrop />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 space-y-16 sm:space-y-20">

        {/* ========================================================= */}
        {/* HERO / PROGRAM HEADER */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Decorative ornament */}
          <div className="flex justify-center items-center gap-3 mb-4 text-[#d49b6a]">
            <span>✦</span>
            <span className="text-lg">◈</span>
            <span>✦</span>
          </div>

          {/* Program Title */}
          <h1 className="font-clash font-bold text-2xl sm:text-4xl md:text-5xl text-white mb-4 tracking-tight leading-tight max-w-4xl mx-auto">
            KVIC – காதி விழிப்புணர்வு மற்றும் கிராமப்புற மேம்பாட்டு நிகழ்ச்சி
          </h1>

          {/* Venue Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#160a04]/90 border border-[#d49b6a]/50 text-[#d49b6a] text-sm sm:text-base font-semibold shadow-md mb-4">
            <MapPin size={16} weight="bold" className="shrink-0" />
            <span>இடம்: தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை</span>
          </div>

          <div className="flex items-center justify-center gap-4 my-4 max-w-xs mx-auto">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d49b6a]" />
            <span className="text-[#d49b6a] text-sm">◆</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d49b6a]" />
          </div>

          {/* Note / Disclaimer Banner */}
          <div className="max-w-2xl mx-auto mt-2 p-3.5 sm:p-4 rounded-xl bg-[#160a04]/80 border border-[#d49b6a]/30 text-xs sm:text-sm text-[#dfc6ab]/80 leading-relaxed shadow-inner">
            <span className="font-bold text-[#d49b6a]">குறிப்பு: </span>
            இது இணையதளத்திற்காகப் பரிந்துரைக்கப்படும் தற்காலிகப் பெயர். நிகழ்ச்சியின் அதிகாரப்பூர்வப் பெயரை ஒருங்கிணைப்பாளர்களிடம் உறுதிப்படுத்த வேண்டும்.
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* SECTION 1: நிகழ்ச்சியைப் பற்றிய அறிமுகம் */}
        {/* ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl bg-gradient-to-br from-[#1b0e08]/95 via-[#160a04]/90 to-[#23150d]/80 border border-[#d49b6a]/30 p-6 sm:p-8 md:p-10 shadow-2xl backdrop-blur-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#d49b6a]/20 text-[#d49b6a] text-sm font-bold border border-[#d49b6a]/40">
              1
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-clash font-bold text-white tracking-wide">
              நிகழ்ச்சியைப் பற்றிய அறிமுகம்
            </h2>
          </div>

          <div className="h-px bg-gradient-to-r from-[#d49b6a]/50 via-[#d49b6a]/20 to-transparent mb-5" />

          <p className="text-[#dfc6ab]/90 text-base sm:text-lg leading-relaxed font-normal">
            காதியின் வரலாறு மற்றும் முக்கியத்துவம், கிராமப்புறத் தொழில்களின் வளர்ச்சி, கிராமப்புற வேலைவாய்ப்பு மற்றும் இந்தியாவின் தற்சார்பு வளர்ச்சி குறித்த விழிப்புணர்வை ஏற்படுத்துவதே இந்நிகழ்ச்சியின் நோக்கமாகும்.
          </p>
        </motion.section>

        {/* ========================================================= */}
        {/* SECTION 2: நிகழ்ச்சியின் முக்கிய நோக்கங்கள் */}
        {/* ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#d49b6a]/20 text-[#d49b6a] text-sm font-bold border border-[#d49b6a]/40">
              2
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-clash font-bold text-white tracking-wide">
              நிகழ்ச்சியின் முக்கிய நோக்கங்கள்
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {OBJECTIVES.map((obj, idx) => {
              const ObjIcon = obj.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -4, borderColor: 'rgba(212,155,106,0.7)' }}
                  transition={{ duration: 0.2 }}
                  className="group relative rounded-xl bg-[#160a04]/90 border border-[#d49b6a]/25 p-5 sm:p-6 shadow-lg hover:shadow-[#d49b6a]/10 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#23150d] border border-[#d49b6a]/35 flex items-center justify-center text-[#d49b6a] shrink-0 group-hover:scale-110 transition-transform">
                    <ObjIcon size={24} weight="duotone" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg mb-1 group-hover:text-[#d49b6a] transition-colors">
                      {obj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#dfc6ab]/80 leading-relaxed">
                      {obj.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ========================================================= */}
        {/* SECTION 3: போட்டிகள் (COMPETITIONS) */}
        {/* ========================================================= */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          {/* Section Heading */}
          <div className="text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#d49b6a]/20 text-[#d49b6a] text-sm font-bold border border-[#d49b6a]/40">
                3
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-clash font-bold text-white tracking-wide">
                போட்டிகள் (Competitions)
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#dfc6ab]/80 mt-2">
              மாணவர்களின் பேச்சுத் திறன் மற்றும் சிந்தனை ஆற்றலை வெளிக்கொணரும் இரண்டு பிரத்யேகப் போட்டிகள்.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d49b6a]/40 bg-[#160a04]/90 px-4 py-2 shadow-md">
              <Sparkle size={14} weight="fill" className="text-[#d49b6a] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-[#d49b6a]">
                அனைத்து பங்கேற்பாளர்களுக்கும் E-சான்றிதழ் வழங்கப்படும்; வெற்றியாளர்களுக்கு பரிசுகள் உண்டு.
              </p>
            </div>
          </div>

          {/* WebGL 3D Gallery Carousel */}
          <div className="w-full">
            <CircularGallery
              items={EVENTS_DATA}
              bend={1.2}
              textColor="#d49b6a"
              borderRadius={0.05}
              onEventClick={setSelectedEvent}
            />
          </div>

          {/* Detailed Dual Competition Cards Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6">
            {/* SPEECH COMPETITION CARD */}
            {speechEvent && (
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-gradient-to-b from-[#1b0e08] to-[#140803] border-2 border-[#d49b6a]/40 hover:border-[#d49b6a] p-6 sm:p-7 shadow-xl flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d49b6a]/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  {/* Top Badge & Title */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d49b6a]/20 border border-[#d49b6a]/40 text-[#d49b6a] text-xs font-bold uppercase tracking-wider">
                      <MicrophoneStage size={14} weight="bold" />
                      <span>பேச்சுப் போட்டி</span>
                    </span>
                    <span className="text-xs text-[#dfc6ab]/70 font-semibold">
                      பதிவு: முற்றிலும் இலவசம்
                    </span>
                  </div>

                  <h3 className="text-2xl font-clash font-bold text-white mb-3 group-hover:text-[#d49b6a] transition-colors">
                    {speechEvent.title}
                  </h3>

                  {/* Highlights Bar */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#d49b6a]">
                      <Clock size={13} weight="bold" className="shrink-0" />
                      <span>3–5 நிமிடங்கள்</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#dfc6ab]">
                      <Chats size={13} weight="bold" className="shrink-0 text-[#d49b6a]" />
                      <span>தமிழ் மட்டும்</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#dfc6ab]">
                      <MapPin size={13} weight="bold" className="shrink-0 text-[#d49b6a]" />
                      <span>TCE</span>
                    </span>
                  </div>

                  {/* Topics */}
                  <div className="mb-5">
                    <h4 className="text-xs font-bold text-[#d49b6a] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span>◆</span> தலைப்புகள்:
                    </h4>
                    <div className="p-3.5 rounded-xl bg-[#160a04] border border-[#d49b6a]/20 text-xs sm:text-sm text-[#dfc6ab]/90 leading-relaxed font-medium">
                      காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு.
                    </div>
                  </div>

                  {/* Rules */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-xs font-bold text-[#d49b6a] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span>◆</span> முக்கிய விதிமுறைகள்:
                    </h4>
                    <ul className="text-xs sm:text-sm text-[#dfc6ab]/85 space-y-1.5 pl-1">
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span>நேரம்: 3–5 நிமிடங்கள்.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span>மொழி: தமிழ் மட்டும்.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span className="font-semibold text-white">விதிமுறை: குறிப்புகளைப் பார்க்காமல் பேச வேண்டும்.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => setSelectedEvent(speechEvent)}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#d49b6a] text-[#23150d] font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-[#e2aa7a] shadow-lg transition-all"
                >
                  <span>விதிமுறைகள் & பதிவு செய்ய</span>
                  <span>→</span>
                </button>
              </motion.div>
            )}

            {/* ESSAY COMPETITION CARD */}
            {essayEvent && (
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-gradient-to-b from-[#1b0e08] to-[#140803] border-2 border-[#d49b6a]/40 hover:border-[#d49b6a] p-6 sm:p-7 shadow-xl flex flex-col justify-between relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#d49b6a]/10 rounded-full blur-2xl pointer-events-none" />

                <div>
                  {/* Top Badge & Title */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#d49b6a]/20 border border-[#d49b6a]/40 text-[#d49b6a] text-xs font-bold uppercase tracking-wider">
                      <Article size={14} weight="bold" />
                      <span>கட்டுரைப் போட்டி</span>
                    </span>
                    <span className="text-xs text-[#dfc6ab]/70 font-semibold">
                      பதிவு: முற்றிலும் இலவசம்
                    </span>
                  </div>

                  <h3 className="text-2xl font-clash font-bold text-white mb-3 group-hover:text-[#d49b6a] transition-colors">
                    {essayEvent.title}
                  </h3>

                  {/* Highlights Bar */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#d49b6a]">
                      <Clock size={13} weight="bold" className="shrink-0" />
                      <span>45 நிமிடம் – 1 மணி நேரம்</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#dfc6ab]">
                      <NotePencil size={13} weight="bold" className="shrink-0 text-[#d49b6a]" />
                      <span>800–1,000 சொற்கள்</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#23150d] border border-[#d49b6a]/30 text-xs font-semibold text-[#dfc6ab]">
                      <MapPin size={13} weight="bold" className="shrink-0 text-[#d49b6a]" />
                      <span>TCE</span>
                    </span>
                  </div>

                  {/* Topics */}
                  <div className="mb-5">
                    <h4 className="text-xs font-bold text-[#d49b6a] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span>◆</span> தலைப்புகள் (ஏதேனும் ஒன்று):
                    </h4>
                    <div className="p-3.5 rounded-xl bg-[#160a04] border border-[#d49b6a]/20 text-xs sm:text-sm text-[#dfc6ab]/90 space-y-2">
                      <p className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">1.</span>
                        <span>இந்தியப் பொருளாதாரத்தில் காதியின் பங்கு.</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">2.</span>
                        <span>சுதந்திரப் போராட்டத்திலிருந்து நவீன நாகரிகம் வரை காதியின் பயணம்.</span>
                      </p>
                      <p className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">3.</span>
                        <span>சுதேசி கொள்கையின் மறுமலர்ச்சி.</span>
                      </p>
                    </div>
                  </div>

                  {/* Rules */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-xs font-bold text-[#d49b6a] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <span>◆</span> முக்கிய விதிமுறைகள்:
                    </h4>
                    <ul className="text-xs sm:text-sm text-[#dfc6ab]/85 space-y-1.5 pl-1">
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span>சொல் வரம்பு: 800–1,000 சொற்கள்.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span>நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம் வரை.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-[#d49b6a] font-bold">›</span>
                        <span className="font-semibold text-white">விதிமுறை: சொந்தமாக எழுத வேண்டும்.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => setSelectedEvent(essayEvent)}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#d49b6a] text-[#23150d] font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-[#e2aa7a] shadow-lg transition-all"
                >
                  <span>விதிமுறைகள் & பதிவு செய்ய</span>
                  <span>→</span>
                </button>
              </motion.div>
            )}
          </div>
        </motion.section>

      </div>

      {/* Event Details & Registration Modal */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </main>
  );
}
