'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { animate, useInView } from 'motion/react';
import { ArrowRight, MicrophoneStage, Article } from '@phosphor-icons/react';
import ContourBackdrop from './ContourBackdrop';
import RecompileText from './RecompileText';

const STATS = [
  { value: 1918, suffix: '', labelEn: 'Khadi Inception (Charkha)', labelTa: 'கதர் தொடக்கம் (Charkha)' },
  { value: 1957, suffix: '', labelEn: 'KVIC Established (MSME)', labelTa: 'KVIC தோற்றம் (MSME)' },
  { value: 2, suffix: '', labelEn: 'Grand Competitions', labelTa: 'மாபெரும் போட்டிகள்' },
  { value: 4, suffix: '+', labelEn: 'Key National Schemes', labelTa: 'முக்கிய தேசியத் திட்டங்கள்' },
];

function StatBlock({
  value,
  suffix = '',
  labelEn,
  labelTa,
}: {
  value: number;
  suffix?: string;
  labelEn: string;
  labelTa: string;
}) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView || !numberRef.current) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        if (numberRef.current) numberRef.current.textContent = Math.round(v).toLocaleString();
      },
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={containerRef} className="flex flex-col items-center text-center p-4 rounded-xl border border-[#d49b6a]/15 bg-[#1a0f09]/60">
      <span
        className="font-clash font-bold leading-none text-[#dfc6ab] tabular-nums"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.8rem)' }}
      >
        <span ref={numberRef}>0</span>
        {suffix}
      </span>
      <span className="mt-2 font-semibold text-[#d49b6a]/90 text-xs sm:text-sm">
        <RecompileText en={labelEn} ta={labelTa} />
      </span>
    </div>
  );
}

export default function HomepageContent() {
  return (
    <div className="relative z-20 bg-[#23150d] text-[#dfc6ab]">
      <ContourBackdrop />
      <div className="relative">

        {/* Hero Inspiration Quote Section */}
        <section className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-16 sm:py-24 md:py-28">
          <div className="max-w-4xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full border border-[#d49b6a]/30 bg-[#1a0f09] text-[#d49b6a] text-xs font-bold uppercase tracking-widest mb-6">
              <RecompileText
                en="KVIC & TCE MADURAI · PEOPLE'S EDUCATION PROGRAMME"
                ta="KVIC & TCE மதுரை · மக்கள் கல்வித் திட்டம்"
              />
            </span>
            <h2
              className="font-clash font-bold leading-[1.05] text-[#dfc6ab]"
              style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
            >
              <RecompileText en="Conquer Stage Fright!" ta="மேடை அச்சம் தவிர்!" />
              <br />
              <span className="text-[#d49b6a]">
                <RecompileText en="Make Pen Your Weapon!" ta="பேனாவை ஆயுதமாக்கு!" />
              </span>
            </h2>
            <p className="mt-6 font-semibold text-[#dfc6ab]/85 text-base sm:text-lg md:text-xl leading-relaxed">
              <RecompileText
                en="“A good orator has the power to change the world; a good writer has the power to change the direction of society.”"
                ta="“ஒரு நல்ல பேச்சாளன் உலகையே மாற்றக்கூடிய வல்லமை படைத்தவன்; ஒரு நல்ல எழுத்தாளன் சமூகத்தின் திசையையே மாற்றக்கூடிய ஆற்றல் கொண்டவன்.”"
              />
            </p>
            <p className="mt-4 text-[#d49b6a]/80 text-sm sm:text-base leading-relaxed">
              <RecompileText
                en="Victory or defeat... let your voice and pen echo on this grand stage! Break your hesitation and enter with confidence. This competition gives your wings of thoughts the power to fly!"
                ta="வெற்றியோ தோல்வியோ... உங்கள் குரலும் உங்கள் எழுத்தும் இந்த மேடையில் ஒலிக்கட்டும்! தயக்கங்களை உடைத்து, தன்னம்பிக்கையோடு களமிறங்குங்கள். உங்கள் சிந்தனைச் சிறகுகளுக்குப் பறக்கக் கற்றுக்கொடுக்கிறது இந்தப் போட்டி!"
              />
            </p>
          </div>
        </section>

        {/* Two Flagship Competitions Grid */}
        <section className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-12 border-t border-[#d49b6a]/15">
          <div className="mb-10 text-center sm:text-left">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#d49b6a]">
              <RecompileText en="COMPETITIONS FOR STUDENTS" ta="மாணவர்களுக்கான போட்டிகள்" />
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-clash font-bold text-white mt-1">
              <RecompileText en="People's Education Programme Competitions" ta="மக்கள் கல்வித் திட்டம் போட்டிகள்" />
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Elocution Competition */}
            <div className="p-6 sm:p-8 rounded-2xl border border-[#d49b6a]/25 bg-[#190d07] flex flex-col justify-between hover:border-[#d49b6a] transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#d49b6a]/15 border border-[#d49b6a]/40 flex items-center justify-center text-[#d49b6a] mb-5">
                  <MicrophoneStage size={26} weight="bold" />
                </div>
                <h4 className="text-xl sm:text-2xl font-clash font-bold text-white mb-2">
                  <RecompileText
                    en="Oratorical Competition"
                    ta="பேச்சுப்போட்டி (Oratorical Competition)"
                  />
                </h4>
                <p className="text-xs sm:text-sm text-[#d49b6a] font-semibold mb-4">
                  <RecompileText
                    en="Time: 3 to 5 minutes · Pure Tamil Speech"
                    ta="நேரம்: 3 முதல் 5 நிமிடங்கள் · தூய தமிழ் உரை"
                  />
                </p>
                <div className="space-y-2 mb-6">
                  <p className="text-xs uppercase tracking-wider text-white/50 font-bold">
                    <RecompileText en="Competition Topics:" ta="தலைப்புகள்:" />
                  </p>
                  <ul className="text-sm text-white/80 space-y-1.5 list-disc list-inside">
                    <li>
                      <RecompileText
                        en="1. Symbol of Nationalism! Modern Face of Khadi!"
                        ta="தேசியத்தின் குறியீடு! நவீனத்தின் முகவரி கதர்!"
                      />
                    </li>
                    <li>
                      <RecompileText
                        en="2. Badge of Freedom! Outfit of Today's Generation!"
                        ta="சுதந்திரத்தின் அடையாளம்! இன்றைய தலைமுறையின் ஆடை!"
                      />
                    </li>
                    <li>
                      <RecompileText
                        en="3. Traditional Khadi... Elegant Fashion!"
                        ta="பாரம்பரியக் கதர்... பாங்கான ஃபேஷன்!"
                      />
                    </li>
                  </ul>
                </div>
              </div>
              <Link
                href="/events?search=speech"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d49b6a] hover:text-white transition-colors"
              >
                <span>
                  <RecompileText en="View Full Guidelines & Rules" ta="முழு விதிமுறைகளைக் காண்க" />
                </span>
                <ArrowRight size={16} />
              </Link>
            </div>

            {/* Essay Competition */}
            <div className="p-6 sm:p-8 rounded-2xl border border-[#d49b6a]/25 bg-[#190d07] flex flex-col justify-between hover:border-[#d49b6a] transition-all">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#d49b6a]/15 border border-[#d49b6a]/40 flex items-center justify-center text-[#d49b6a] mb-5">
                  <Article size={26} weight="bold" />
                </div>
                <h4 className="text-xl sm:text-2xl font-clash font-bold text-white mb-2">
                  <RecompileText
                    en="Essay Writing Competition"
                    ta="கட்டுரைப்போட்டி (Essay Writing)"
                  />
                </h4>
                <p className="text-xs sm:text-sm text-[#d49b6a] font-semibold mb-4">
                  <RecompileText
                    en="Time: 45 min - 1 hour · School: 300-500 words, College: 800-1000 words"
                    ta="நேரம்: 45 நிமி - 1 மணி நேரம் · பள்ளி: 300-500 சொற்கள், கல்லூரி: 800-1000 சொற்கள்"
                  />
                </p>
                <div className="space-y-2 mb-6">
                  <p className="text-xs uppercase tracking-wider text-white/50 font-bold">
                    <RecompileText en="Essay Topics:" ta="தலைப்புகள்:" />
                  </p>
                  <ul className="text-sm text-white/80 space-y-1.5 list-disc list-inside">
                    <li>
                      <RecompileText
                        en="1. Khadi & Indian Economy: Yesterday & Today"
                        ta="கதரும் இந்தியப் பொருளாதாரமும்: நேற்றும் இன்றும்"
                      />
                    </li>
                    <li>
                      <RecompileText
                        en="2. From Freedom Movement to Modern Civilization"
                        ta="தேச விடுதலை முதல் நவீன நாகரிகம் வரை கதரின் பயணம்"
                      />
                    </li>
                    <li>
                      <RecompileText
                        en="3. Renaissance of Swadeshi: Khadi Perspective & Fashion"
                        ta="சுதேசி தத்துவத்தின் மறுமலர்ச்சி: கதர் பார்வையும் ஃபேஷனும்"
                      />
                    </li>
                  </ul>
                </div>
              </div>
              <Link
                href="/events?search=essay"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d49b6a] hover:text-white transition-colors"
              >
                <span>
                  <RecompileText en="View Full Guidelines & Rules" ta="முழு விதிமுறைகளைக் காண்க" />
                </span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* KVIC Key Schemes Highlight Section */}
        <section className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-16 border-t border-[#d49b6a]/15 bg-[#1f120a]/40">
          <div className="max-w-3xl mb-10">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#d49b6a]">
              <RecompileText en="KVIC SCHEMES & INITIATIVES" ta="KVIC திட்டங்கள் & செயல்பாடுகள்" />
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-clash font-bold text-white mt-1">
              <RecompileText
                en="Rural Enterprises & Self-Reliance Initiatives"
                ta="கிராமப்புறத் தொழில் மற்றும் சுயசார்பு முயற்சிகள்"
              />
            </h3>
            <p className="text-[#dfc6ab]/70 text-sm sm:text-base mt-2">
              <RecompileText
                en="Functioning under the Ministry of MSME, Government of India, KVIC advances rural employment, traditional craftsmanship, and swadeshi production."
                ta="இந்திய அரசின் நுண், சிறு மற்றும் நடுத்தரத் தொழில் அமைச்சகத்தின் (Ministry of MSME) கீழ் இயங்கும் KVIC கிராமப்புற வேலைவாய்ப்பையும் சுதேசி உற்பத்தியையும் முன்னெடுத்து வருகிறது."
              />
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
              <span className="text-2xl mb-2 block"></span>
              <h5 className="font-bold text-white text-base mb-1">
                <RecompileText en="Khadi & Handloom" ta="கதர் & கைத்தறி" />
              </h5>
              <p className="text-xs text-[#dfc6ab]/70 leading-relaxed">
                <RecompileText
                  en="Enhancing spinning and weaving livelihood via traditional Charkhas and looms."
                  ta="ராட்டினங்கள் (Charkha) மற்றும் தறிகள் மூலம் நூல் நூற்பு மற்றும் நெசவுத் தொழிலை மேம்படுத்துதல்."
                />
              </p>
            </div>
            <div className="p-5 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
              <span className="text-2xl mb-2 block"></span>
              <h5 className="font-bold text-white text-base mb-1">
                <RecompileText en="PMEGP Scheme" ta="PMEGP திட்டம்" />
              </h5>
              <p className="text-xs text-[#dfc6ab]/70 leading-relaxed">
                <RecompileText
                  en="Loans and subsidies for rural youth to launch new industrial and service enterprises."
                  ta="பிரதமரின் வேலைவாய்ப்பு உருவாக்கம் மூலம் கிராமப்புற இளைஞர்களுக்குக் கடனுதவியும் மானியமும்."
                />
              </p>
            </div>
            <div className="p-5 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
              <span className="text-2xl mb-2 block"></span>
              <h5 className="font-bold text-white text-base mb-1">
                <RecompileText en="Honey Mission" ta="தேனீ வளர்ப்பு" />
              </h5>
              <p className="text-xs text-[#dfc6ab]/70 leading-relaxed">
                <RecompileText
                  en="Providing beekeeping colonies and hands-on training to multiply farmers' income."
                  ta="Honey Mission மூலம் விவசாயிகளின் வருமானத்தைப் பெருக்கத் தேனீ வளர்ப்புப் பெட்டிகள் மற்றும் பயிற்சி."
                />
              </p>
            </div>
            <div className="p-5 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
              <span className="text-2xl mb-2 block"></span>
              <h5 className="font-bold text-white text-base mb-1">
                <RecompileText en="Pottery Empowerment" ta="மட்பாண்டத் தொழில்" />
              </h5>
              <p className="text-xs text-[#dfc6ab]/70 leading-relaxed">
                <RecompileText
                  en="Providing electric potter wheels and modern toolkits via Kumbhar Sashaktikaran Yojana."
                  ta="கும்பா சசக்திகரன் திட்டம் மூலம் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்கள்."
                />
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-16 sm:py-20 border-t border-[#d49b6a]/15">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {STATS.map((s) => (
              <StatBlock
                key={s.labelEn}
                value={s.value}
                suffix={s.suffix}
                labelEn={s.labelEn}
                labelTa={s.labelTa}
              />
            ))}
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section
          className="px-6 sm:px-10 md:px-16 lg:px-24 xl:px-32 py-16 sm:py-24
            border-t border-[#d49b6a]/15
            flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8"
        >
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#d49b6a]">
              <RecompileText en="2026-2027 INITIATIVE" ta="2026-2027 முன்னெடுப்பு" />
            </span>
            <p
              className="font-clash font-bold leading-[0.95] text-[#dfc6ab] mt-1"
              style={{ fontSize: 'clamp(1.8rem, 4vw, 3.2rem)' }}
            >
              <RecompileText
                en="Thiagarajar College of Engineering"
                ta="மதுரை தியாகராசர் பொறியியற் கல்லூரி"
              />
              <br />
              <span className="text-[#d49b6a]">TCE Madurai Campus.</span>
            </p>
          </div>
          <Link
            href="/events"
            data-cursor="Events"
            className="group flex items-center gap-4 border border-[#d49b6a] bg-[#d49b6a] text-[#23150d]
              px-6 py-4 sm:px-8 sm:py-5 rounded-xl font-bold uppercase tracking-wider text-sm
              hover:bg-[#dfc6ab] hover:border-[#dfc6ab] transition-all duration-300 shadow-xl"
          >
            <span>
              <RecompileText en="Explore All Competitions & Events" ta="போட்டிகள் விவரம் காண்க" />
            </span>
            <ArrowRight
              size={20}
              weight="bold"
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </section>

      </div>
    </div>
  );
}
