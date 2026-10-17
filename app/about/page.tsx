'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scissors, Briefcase, Flower, HandHeart, Flag, Leaf } from '@phosphor-icons/react';
import MarqueeCTA from '../components/MarqueeCTA';
import ContourBackdrop from '../components/ContourBackdrop';
import Countdown from '../components/Countdown';
import UnderMaintenance from '../components/UnderMaintenance';
import { ABOUT_MAINTENANCE } from '../maintenance';
import RecompileText from '../components/RecompileText';

gsap.registerPlugin(ScrollTrigger);

const KVIC_TIMELINE = [
  {
    year: '1918',
    titleEn: 'Inception of the Khadi Movement',
    titleTa: 'கதர் இயக்கத்தின் தொடக்கம்',
    descEn: 'Mahatma Gandhi championed khadi weaving at Sabarmati Ashram using traditional Charkhas, transforming self-spun indigenous fabric into a nonviolent freedom struggle against British mill cloth.',
    descTa: 'மகாத்மா காந்தியடிகள் குஜராத்தின் சபர்மதி ஆசிரமத்தில் கைத்தறி மற்றும் ராட்டினத்தைப் (Charkha) பயன்படுத்தி கதர் நெசவை ஊக்குவித்தார். பிரிட்டிஷ் மில் ஆடைகளுக்குப் பதிலாகச் சொந்தமாக நூல் நூற்று ஆடை அணிவதை ஒரு போராட்ட வடிவமாக மாற்றினார்.',
  },
  {
    year: '1920-1922',
    titleEn: 'Swadeshi & Non-Cooperation Movement',
    titleTa: 'சுதேசி & ஒத்துழையாமை இயக்கம்',
    descEn: 'During Non-Cooperation, boycotts and bonfires of foreign textiles took place nationwide. Wearing khadi became the primary hallmark of freedom fighters and the emblem of national unity.',
    descTa: 'ஒத்துழையாமை இயக்கத்தின் போது அந்நியத் துணிகளைப் புறக்கணித்துத் தீயிட்டுக் கொளுத்தும் போராட்டங்கள் நடைபெற்றன. கதர் ஆடை அணிவது விடுதலைப் போராட்ட வீரர்களின் முதன்மை அடையாளமாகவும் ஒற்றுமையின் குறியீடாகவும் மாறியது.',
  },
  {
    year: '1925',
    titleEn: 'All India Spinners Association Formed',
    titleTa: 'அகில இந்திய கதர் வாரியம்',
    descEn: 'To systematically organize khadi production and unite rural artisans across the country, the All India Spinners Association was established under Mahatma Gandhi’s visionary leadership.',
    descTa: 'கதர் உற்பத்தியை நாடு முழுவதும் முறைப்படுத்தவும், கிராமப்புற நெசவாளர்களை ஒருங்கிணைக்கவும் காந்தியடிகளின் தலைமையில் அகில இந்திய கதர் வாரியம் (All India Spinners Association) உருவாக்கப்பட்டது.',
  },
  {
    year: '1956',
    titleEn: 'Enactment of the KVIC Act',
    titleTa: 'KVIC சட்டப்பூர்வ அமைப்பாக மாறுதல்',
    descEn: 'Following Independence, the Indian Parliament enacted the Khadi and Village Industries Commission Act (1956) to formally protect, encourage, and scale rural cottage industries.',
    descTa: 'சுதந்திரத்திற்குப் பிறகு கதர் மற்றும் கிராமப்புறத் தொழில்களைப் பாதுகாத்து ஊக்குவிக்க இந்திய அரசு KVIC சட்டத்தை (1956) நாடாளுமன்றத்தில் இயற்றியது.',
  },
  {
    year: '1957',
    titleEn: 'Official Inception of KVIC',
    titleTa: 'KVIC அதிகாரப்பூர்வமாகச் செயல்படத் தொடங்குதல்',
    descEn: 'In April 1957, KVIC officially commenced operations as a statutory body under the Ministry of MSME, taking stewardship of all functions of the All India Khadi Board.',
    descTa: 'ஏப்ரல் 1957-இல் KVIC (Khadi and Village Industries Commission) முறையான அரசமைப்பாகச் செயல்படத் தொடங்கி, அகில இந்திய கதர் வாரியத்தின் பணிகளைத் தன் பொறுப்பில் எடுத்துக்கொண்டது.',
  },
];

interface Scheme {
  icon: React.ComponentType<{ size?: number | string; weight?: string; className?: string }>;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
}

const KVIC_SCHEMES: Scheme[] = [
  {
    icon: Scissors,
    titleEn: 'Khadi & Handloom Development',
    titleTa: 'கதர் மற்றும் கைத்தறி வளர்ச்சி',
    descEn: 'Empowering spinning and handloom weaving clusters via modern charkhas, eco-dyes, and global market linkages.',
    descTa: 'பாரம்பரிய ராட்டினங்கள் (Charkha) மற்றும் தறிகள் மூலம் நூல் நூற்பு மற்றும் நெசவுத் தொழிலை மேம்படுத்துதல்.',
  },
  {
    icon: Briefcase,
    titleEn: 'PMEGP Scheme',
    titleTa: 'PMEGP திட்டம்',
    descEn: 'Prime Minister’s Employment Generation Programme extending collateral-free loans and central subsidies for youth-led rural startups.',
    descTa: 'Prime Minister’s Employment Generation Programme மூலமாகக் கிராமப்புற இளைஞர்களுக்குப் புதிய தொழில் தொடங்கக் கடனுதவியும் மானியமும் வழங்குதல்.',
  },
  {
    icon: Flower,
    titleEn: 'Honey Mission (Beekeeping)',
    titleTa: 'தேனீ வளர்ப்பு (Honey Mission)',
    descEn: 'Providing scientific beekeeping bee boxes, honey extractors, and master training to boost rural agrarian income.',
    descTa: 'கிராமப்புற விவசாயிகளின் வருமானத்தைப் பெருக்கத் தேனீ வளர்ப்புப் பெட்டிகள் மற்றும் பயிற்சிகளை வழங்குதல்.',
  },
  {
    icon: HandHeart,
    titleEn: 'Kumbhar Sashaktikaran Yojana (Pottery)',
    titleTa: 'மட்பாண்டத் தொழில் (Kumbhar Sashaktikaran Yojana)',
    descEn: 'Distributing modern electric potter wheels and pug mills to revive heritage terracotta and pottery craftsmanship.',
    descTa: 'பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்களை வழங்கி அவர்களின் வாழ்வாதாரத்தை உயர்த்துதல்.',
  },
];

function AboutPageContent() {
  const introRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (introRef.current) {
        gsap.fromTo(
          introRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="relative min-h-[100dvh] bg-[#23150d] text-[#dfc6ab] overflow-x-hidden">
      <ContourBackdrop />
      <div className="relative">

        {/* Hero Banner Section */}
        <section className="relative px-5 sm:px-10 md:px-16 lg:px-24 pt-32 sm:pt-40 md:pt-48 pb-14 sm:pb-20">
          <div ref={introRef} className="max-w-5xl mx-auto w-full">
            <span className="font-bold uppercase tracking-[0.25em] text-[#d49b6a] text-xs sm:text-sm block mb-3">
              <RecompileText
                en="KVIC & TCE MADURAI · ABOUT THE INITIATIVE"
                ta="KVIC & TCE மதுரை · அறிமுகம்"
              />
            </span>
            <h1 className="font-clash font-bold text-[#dfc6ab] leading-[1.05] text-3xl sm:text-5xl md:text-6xl mb-6">
              <RecompileText
                en="Khadi and Village Industries Commission"
                ta="கதர் மற்றும் கிராமத் தொழில்கள் ஆணையம்"
              />
              <br />
              <span className="text-[#d49b6a]">
                <RecompileText
                  en="& Thiagarajar College of Engineering, Madurai"
                  ta="& மதுரை தியாகராசர் பொறியியற் கல்லூரி"
                />
              </span>
            </h1>

            <div className="p-6 sm:p-8 rounded-2xl border border-[#d49b6a]/30 bg-[#1a0f09]/80 backdrop-blur-sm space-y-4 text-sm sm:text-base md:text-lg leading-relaxed text-[#dfc6ab]/90">
              <p>
                <strong>Khadi and Village Industries Commission (KVIC)</strong> -{' '}
                <RecompileText
                  en="is a statutory body created under the Ministry of Micro, Small and Medium Enterprises (Ministry of MSME), Government of India."
                  ta="கதர் மற்றும் கிராமத் தொழில்கள் ஆணையம் என்பது இந்திய அரசின் நுண், சிறு மற்றும் நடுத்தரத் தொழில் அமைச்சகத்தின் (Ministry of MSME) கீழ் இயங்கும் ஒரு சட்டப்பூர்வ அமைப்பாகும்."
                />
              </p>
              <p>
                <RecompileText
                  en="Dedicated to empowering rural economies, fostering indigenous self-reliance, and generating sustainable employment opportunities."
                  ta="கிராமப்புறப் பொருளாதாரத்தை மேம்படுத்தவும், சுயசார்பு மற்றும் வேலைவாய்ப்பை உருவாக்கவும் இவ்வமைப்பு அர்ப்பணிப்புடன் செயல்பட்டு வருகிறது."
                />
              </p>
            </div>

            {/* Facts Table Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              <div className="p-4 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
                <span className="text-xs uppercase tracking-wider text-white/50 block font-bold mb-1">
                  <RecompileText en="Inception" ta="தோற்றம்" />
                </span>
                <p className="text-sm font-semibold text-white">
                  <RecompileText
                    en="Established in April 1957 under the Parliament KVIC Act of 1956."
                    ta="1956-ஆம் ஆண்டின் KVIC சட்டத்தின் கீழ் 1957 ஏப்ரலில் தொடங்கப்பட்டது."
                  />
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
                <span className="text-xs uppercase tracking-wider text-white/50 block font-bold mb-1">
                  <RecompileText en="Headquarters" ta="தலைமையகம்" />
                </span>
                <p className="text-sm font-semibold text-white">
                  <RecompileText en="Mumbai, Maharashtra, India." ta="மும்பை, மகாராஷ்டிரா." />
                </p>
              </div>
              <div className="p-4 rounded-xl border border-[#d49b6a]/20 bg-[#160a04]">
                <span className="text-xs uppercase tracking-wider text-white/50 block font-bold mb-1">
                  <RecompileText en="Core Mission" ta="முக்கிய நோக்கம்" />
                </span>
                <p className="text-sm font-semibold text-white">
                  <RecompileText
                    en="Rural job generation, khadi promotion, and village self-sustenance."
                    ta="கிராமப்புற வேலைவாய்ப்பு உருவாக்கம், கதர் நெசவு ஊக்குவிப்பு, கிராமத் தொழில்கள் வளர்ச்சி."
                  />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* History of Khadi Timeline */}
        <section className="relative px-5 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-20 border-t border-[#d49b6a]/15 bg-[#1e1008]/50">
          <div className="max-w-5xl mx-auto">
            <div className="mb-12">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#d49b6a]">
                <RecompileText en="HISTORICAL JOURNEY" ta="வரலாற்றுப் பயணம்" />
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-clash font-bold text-white mt-1">
                <RecompileText
                  en="Genesis & Evolution of the Khadi Movement"
                  ta="கதர் இயக்கத்தின் தோற்றமும் வளர்ச்சியும்"
                />
              </h2>
            </div>

            <div className="space-y-6">
              {KVIC_TIMELINE.map((item, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-[#d49b6a]/20 bg-[#170c06] flex flex-col md:flex-row md:items-start gap-4 md:gap-8 hover:border-[#d49b6a] transition-colors"
                >
                  <div className="shrink-0 w-28">
                    <span className="inline-block px-3 py-1 rounded-md bg-[#d49b6a]/15 border border-[#d49b6a]/40 text-[#d49b6a] font-clash font-bold text-base sm:text-lg">
                      {item.year}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      <RecompileText en={item.titleEn} ta={item.titleTa} />
                    </h3>
                    <p className="text-sm sm:text-base text-[#dfc6ab]/75 leading-relaxed">
                      <RecompileText en={item.descEn} ta={item.descTa} />
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Historical Facts & Modern Sustainable Fashion */}
        <section className="relative px-5 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-20 border-t border-[#d49b6a]/15">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-6 sm:p-8 rounded-2xl border border-[#d49b6a]/25 bg-[#170c06]">
                <div className="w-10 h-10 rounded-xl bg-[#23150d] border border-[#d49b6a]/30 flex items-center justify-center text-[#d49b6a] mb-4">
                  <Flag size={22} weight="duotone" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  <RecompileText en="Historic Significance of Khadi" ta="வரலாற்றின் முக்கிய சுவாரசியங்கள்" />
                </h3>
                <ul className="space-y-4 text-sm sm:text-base text-[#dfc6ab]/80">
                  <li className="flex items-start gap-3">
                    <span className="text-[#d49b6a] font-bold mt-1">•</span>
                    <span>
                      <RecompileText
                        en="National Flag Heritage: Under the Indian Flag Code, the Tricolor of independent India must legally be crafted from hand-spun, hand-woven Khadi."
                        ta="கொடியில் கதர்: சுதந்திர இந்தியாவின் தேசியக் கொடி சட்டப்படி கதர்த் துணியில் மட்டுமே தயாரிக்கப்பட வேண்டும் என்ற விதி உருவாக்கப்பட்டது."
                      />
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#d49b6a] font-bold mt-1">•</span>
                    <span>
                      <RecompileText
                        en="Economic Sovereignty: Khadi shattered colonial economic exploitation of purchasing Indian cotton cheaply and selling manufactured cloth back at exorbitant prices."
                        ta="பொருளாதார ஆயுதம்: “இந்தியாவின் பருத்தியைக் குறைந்த விலைக்கு வாங்கி, அதை மில்களில் துணியாக்கி மீண்டும் இந்தியாவுக்கே அதிக விலைக்கு விற்கும்” ஆங்கிலேயரின் பொருளாதாரச் சுரண்டலை உடைக்கக் கதர் பயன்பட்டது."
                      />
                    </span>
                  </li>
                </ul>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl border border-[#d49b6a]/25 bg-[#170c06]">
                <div className="w-10 h-10 rounded-xl bg-[#23150d] border border-[#d49b6a]/30 flex items-center justify-center text-[#d49b6a] mb-4">
                  <Leaf size={22} weight="duotone" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  <RecompileText en="Khadi in Modern Sustainable Fashion" ta="நவீன ஃபேஷன் உலகிற்கு கதர்" />
                </h3>
                <p className="text-sm sm:text-base text-[#dfc6ab]/80 leading-relaxed">
                  <RecompileText
                    en="Today, Khadi is not merely a historic relic; it has blossomed into an internationally celebrated brand embodying 'Eco-friendly', zero-carbon-footprint, and 'Sustainable Luxury Fashion'."
                    ta="தற்போதைய நிலை: இன்று கதர் வெறும் வரலாற்றுச் சின்னம் மட்டுமல்லாமல், “Eco-friendly” மற்றும் “Sustainable Fashion” என்ற நவீன அடையாளத்துடன் உலக அளவில் புகழ்பெற்ற ஒரு பிராண்டாக உருவெடுத்துள்ளது."
                  />
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#dfc6ab]/80 leading-relaxed">
                  <RecompileText
                    en="Rooted in Mahatma Gandhi's principles of Swadeshi and village self-reliance, KVIC has modernized Khadi into high-fashion wear loved by contemporary youth across the globe."
                    ta="மகாத்மா காந்தியடிகளின் “சுதேசி” மற்றும் “கிராம சுயராஜ்யம்” கொள்கைகளின் அடிப்படையில் உருவாக்கப்பட்ட இந்த அமைப்பு, தற்போது கதர் ஆடைகளை உலகளாவிய “ஃபேஷன்” வர்த்தகப் பொருளாகவும் மாற்றியமைத்து வருகிறது."
                  />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Schemes */}
        <section className="relative px-5 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-20 border-t border-[#d49b6a]/15 bg-[#1e1008]/50">
          <div className="max-w-5xl mx-auto">
            <div className="mb-10 text-center sm:text-left">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#d49b6a]">
                <RecompileText en="PROGRAMMES" ta="செயல்பாடுகள்" />
              </span>
              <h2 className="text-3xl sm:text-4xl font-clash font-bold text-white mt-1">
                <RecompileText
                  en="KVIC Major Initiatives & Livelihood Schemes"
                  ta="KVIC முக்கியச் செயல்பாடுகள் & திட்டங்கள்"
                />
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {KVIC_SCHEMES.map((scheme, idx) => {
                const SchemeIcon = scheme.icon;
                return (
                  <div key={idx} className="p-6 rounded-2xl border border-[#d49b6a]/20 bg-[#160a04]">
                    <div className="w-12 h-12 rounded-xl bg-[#23150d] border border-[#d49b6a]/30 flex items-center justify-center text-[#d49b6a] mb-4">
                      <SchemeIcon size={24} weight="duotone" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                      <RecompileText en={scheme.titleEn} ta={scheme.titleTa} />
                    </h3>
                    <p className="text-sm text-[#dfc6ab]/75 leading-relaxed">
                      <RecompileText en={scheme.descEn} ta={scheme.descTa} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Makkal Kalvi Thittam TCE Context */}
        <section className="relative px-5 sm:px-10 md:px-16 lg:px-24 py-16 sm:py-24 border-t border-[#d49b6a]/15">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#d49b6a] mb-2">
              <RecompileText
                en="PEOPLE'S EDUCATION PROGRAMME (2026-2027)"
                ta="மக்கள் கல்வித் திட்டம் (2026-2027)"
              />
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-clash font-bold text-white mb-6">
              <RecompileText
                en="Thiagarajar College of Engineering, Madurai"
                ta="மதுரை தியாகராசர் பொறியியற் கல்லூரி"
              />
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-[#dfc6ab]/85 leading-relaxed max-w-3xl mb-8">
              <RecompileText
                en="To spread awareness about Swadeshi industries, KVIC conducts the prestigious People's Education Programme across premier institutions. For 2026-2027, the grand initiative is jointly hosted at Thiagarajar College of Engineering (TCE), Madurai. Students from all colleges and schools are warmly invited to participate and excel!"
                ta="கே.வி.ஐ.சி (KVIC) தனது செயல்பாடுகளைப் பொதுமக்களிடையே பரப்புவதற்காகப் புகழ்பெற்ற கல்லூரிகளில் ‘மக்கள் கல்வித் திட்டத்தை’ நடத்தி வருகிறது. இந்த முன்னெடுப்பில் 2026-2027 ஆம் ஆண்டுக்கான ‘மக்கள் கல்வித் திட்டம்’ மதுரை தியாகராசர் பொறியியற் கல்லூரி வளாகத்தில் நடத்தப்படுகிறது. ஆர்வமுள்ள மாணவர்கள் கலந்துகொண்டு இந்நிகழ்வினைச் சிறப்பிக்குமாறு கேட்டுக்கொள்கிறோம்."
              />
            </p>
            <p className="font-bold text-lg sm:text-xl text-[#d49b6a] mb-10">
              <RecompileText
                en="“Conquer stage fright! Make pen your weapon!”"
                ta="“மேடை அச்சம் தவிர்! பேனாவை ஆயுதமாக்கு!”"
              />
            </p>

            <Countdown targetDate="2026-09-03T09:30:00" className="text-[#dfc6ab] mb-8" />
            <MarqueeCTA href="/events" label="Explore Competitions" dataCursor="Events" />
          </div>
        </section>

      </div>
    </main>
  );
}

export default function AboutPage() {
  if (ABOUT_MAINTENANCE) return <UnderMaintenance title="About" />;
  return <AboutPageContent />;
}
