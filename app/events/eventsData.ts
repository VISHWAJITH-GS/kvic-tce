export interface GalleryEvent {
  id: string;
  title: string;
  titleEn: string;
  titleTa: string;
  image: string;
  topics: string[];
  topicsEn: string[];
  rules: string[];
  rulesEn: string[];
  evaluation?: string[];
  evaluationEn?: string[];
  formUrl: string;
  date: string;
  venue: string;
}

export const EVENTS_DATA: GalleryEvent[] = [
  {
    id: 'speech-competition',
    title: 'பேச்சுப்போட்டி (Speech)',
    titleEn: 'Oratorical Competition',
    titleTa: 'பேச்சுப்போட்டி (Speech)',
    image: '/tce-banner.png',
    date: '03 Sep 2026 · 10:00 AM',
    venue: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) அரங்கம்',
    topics: [
      'தேசியத்தின் குறியீடு! நவீனத்தின் முகவரி கதர்!',
      'சுதந்திரத்தின் அடையாளம்! இன்றைய தலைமுறையின் ஆடை!',
      'பாரம்பரியக் கதர்... பாங்கான ஃபேஷன்!',
    ],
    topicsEn: [
      'Symbol of Nationalism! Modern Face of Khadi!',
      'Emblem of Freedom! Outfit of Today’s Generation!',
      'Heritage Khadi... Elegant Fashion!',
    ],
    rules: [
      'கால அளவு: ஒவ்வொரு போட்டியாளருக்கும் பேசுவதற்கு 3 முதல் 5 நிமிடங்கள் வழங்கப்படும்.',
      'எச்சரிக்கை மணி: 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.',
      'நேரத்தைக் கடந்து பேசுபவர்களுக்கு மதிப்பெண்கள் குறைக்கப்படும்.',
      'தூய தமிழ்: பேச்சு முற்றிலும் தமிழிலேயே அமைதல் வேண்டும்.',
      'தெளிவு: சொற்களின் உச்சரிப்புத் தெளிவு, ஒலி நயம் மற்றும் குரல் ஏற்ற இறக்கம் முக்கியமாகக் கருதப்படும்.',
      'மேடை நாகரிகம்: தரக்குறைவான சொற்கள் பேசுவதற்குத் தடை விதிக்கப்பட்டுள்ளது.',
      'குறிப்புகள்: மேடையில் குறிப்புகளைப் பார்த்துப் பேச அனுமதி இல்லை.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம் (Free Registration).',
    ],
    rulesEn: [
      'Time Limit: Each participant is allotted 3 to 5 minutes to deliver their speech.',
      'Warning Bell: Warning bell at the 3rd minute; final bell at the 5th minute.',
      'Penalty: Exceeding time limit will incur deduction of points.',
      'Language: The speech must be delivered eloquently in Tamil.',
      'Clarity: Pronunciation clarity, rhythm, and vocal modulation are key criteria.',
      'Decorum: Use of inappropriate vocabulary is strictly barred.',
      'Notes: Reading from paper/notes on stage is not permitted.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['உச்சரிப்புத் தெளிவு', 'கருத்துச் செறிவு', 'குரல் ஏற்ற இறக்கம்', 'மேடைத் தன்னம்பிக்கை'],
    evaluationEn: ['Clarity of Diction', 'Depth of Content', 'Voice Modulation', 'Stage Confidence'],
    formUrl: 'https://www.tce.edu',
  },
  {
    id: 'essay-competition',
    title: 'கட்டுரைப்போட்டி (Essay)',
    titleEn: 'Essay Writing Competition',
    titleTa: 'கட்டுரைப்போட்டி (Essay)',
    image: '/tce-banner.png',
    date: '03 Sep 2026 · 02:00 PM',
    venue: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) தேர்வு அரங்கம்',
    topics: [
      'கதரும் இந்தியப் பொருளாதாரமும்: நேற்றும் இன்றும்',
      'தேச விடுதலை முதல் நவீன நாகரிகம் வரை கதரின் பயணம்',
      'சுதேசி தத்துவத்தின் மறுமலர்ச்சி: கதர் பார்வையும் ஃபேஷனும்',
    ],
    topicsEn: [
      'Khadi & Indian Economy: Yesterday & Today',
      'From Freedom Struggle to Modern Civilization: The Odyssey of Khadi',
      'Renaissance of Swadeshi: Khadi Outlook & Contemporary Fashion',
    ],
    rules: [
      'சொல் வரம்பு: பள்ளி மாணவர்கள் 300-500 சொற்கள், கல்லூரி / பொதுப்பிரிவினர் 800-1000 சொற்கள்.',
      'நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம்.',
      'சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் எழுதப்பட வேண்டும்.',
      'அமைப்பு: முன்னுரை, உடற்பகுதி, முடிவுரை ஆகியவற்றுடன் கட்டுரை அமைய வேண்டும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம் (Free Registration).',
    ],
    rulesEn: [
      'Word Limit: School students 300-500 words; College/General 800-1000 words.',
      'Duration: 45 minutes to 1 hour on-campus session.',
      'Originality: Content must be completely authentic and written in grammatically sound Tamil.',
      'Structure: Essay should feature Introduction, Thematic Elaboration, and Conclusion.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['மொழி நடை', 'கருத்து ஆழம்', 'கட்டமைப்பு', 'சுய சிந்தனை'],
    evaluationEn: ['Literary Style', 'Content Depth', 'Logical Structure', 'Original Thought'],
    formUrl: 'https://www.tce.edu',
  },
  {
    id: 'khadi-handloom-development',
    title: 'கதர் & கைத்தறி கண்காட்சி',
    titleEn: 'Khadi & Handloom Expo',
    titleTa: 'கதர் & கைத்தறி கண்காட்சி',
    image: '/tce-banner.png',
    date: '03 - 04 Sep 2026 · 09:30 AM',
    venue: 'TCE முதன்மை வளாக அரங்கம்',
    topics: [
      'பாரம்பரிய ராட்டினங்கள் (Charkha) மற்றும் தறிகள் மூலம் நூல் நூற்பு',
      'சுதேசி கைத்தறி தயாரிப்புகள் மற்றும் நவீன சுற்றுச்சூழல் ஃபேஷன்',
      'கிராமப்புற நெசவாளர்களின் வாழ்வாதார மேம்பாடு',
    ],
    topicsEn: [
      'Live spinning on traditional Charkhas and authentic handlooms',
      'Indigenous Swadeshi hand-woven textiles and sustainable fashion',
      'Livelihood cluster elevation for rural spinners and weavers',
    ],
    rules: [
      'அனைத்து கல்லூரி மற்றும் பள்ளி மாணவர்களுக்கும் பொதுமக்களுக்கும் அனுமதி உண்டு.',
      'நேரடி ராட்டின செயல்முறை விளக்கங்கள் மற்றும் கைத்தறி நெசவு பயிற்சிகள் வழங்கப்படும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம் (Free Entry).',
    ],
    rulesEn: [
      'Open to all school & college students, faculty, and the public.',
      'Live master artisan demonstrations and hands-on spinning experience.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['கைவினைத் திறன்', 'பாரம்பரிய நெசவு நுட்பங்கள்'],
    evaluationEn: ['Artisanal Craftsmanship', 'Heritage Weaving Techniques'],
    formUrl: 'https://www.tce.edu',
  },
  {
    id: 'pmegp-scheme-guidance',
    title: 'PMEGP தொழில் கருத்தரங்கம்',
    titleEn: 'PMEGP Youth Entrepreneurship Seminar',
    titleTa: 'PMEGP தொழில் கருத்தரங்கம்',
    image: '/tce-banner.png',
    date: '04 Sep 2026 · 10:00 AM',
    venue: 'TCE கருத்தரங்கக் கூடம்',
    topics: [
      'பிரதமரின் வேலைவாய்ப்பு உருவாக்கத் திட்டம் (PMEGP)',
      'புதிய தொழில் தொடங்க மத்திய அரசு மானிய கடனுதவி மற்றும் திட்ட வழிகாட்டல்',
      'திட்ட அறிக்கை தயாரித்தல் மற்றும் வங்கி அனுமதிகள்',
    ],
    topicsEn: [
      'Prime Minister’s Employment Generation Programme (PMEGP) overview',
      'Central subsidies, collateral-free credit, and startup guidance',
      'Detailed Project Report (DPR) preparation and bank sanction roadmap',
    ],
    rules: [
      'தொழில் தொடங்க ஆர்வமுள்ள கல்லூரி இறுதியாண்டு மாணவர்கள் மற்றும் இளைஞர்கள் பங்கேற்கலாம்.',
      'மத்திய அரசு மானியம் மற்றும் வங்கி கடன் விண்ணப்ப வழிகாட்டல்கள் நேரடியாக வழங்கப்படும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம்.',
    ],
    rulesEn: [
      'Open to final-year students, graduates, and aspiring rural entrepreneurs.',
      'Direct guidance from MSME & KVIC officials on loan sanctioning.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['தொழில் யோசனை', 'திட்ட சாத்தியக்கூறு'],
    evaluationEn: ['Venture Concept', 'Commercial Feasibility'],
    formUrl: 'https://www.tce.edu',
  },
  {
    id: 'honey-mission',
    title: 'தேனீ வளர்ப்பு (Honey Mission)',
    titleEn: 'Honey Mission & Beekeeping Workshop',
    titleTa: 'தேனீ வளர்ப்பு (Honey Mission)',
    image: '/tce-banner.png',
    date: '04 Sep 2026 · 01:30 PM',
    venue: 'TCE பயிலரங்க அரங்கம்',
    topics: [
      'அறிவியல் பூர்வ தேனீ வளர்ப்பு (Honey Mission)',
      'கிராமப்புற விவசாயிகளின் வருமானத்தைப் பெருக்கும் வழிமுறைகள்',
      'தேன் பிரித்தெடுக்கும் கருவிகள் மற்றும் சந்தை வாய்ப்புகள்',
    ],
    topicsEn: [
      'Scientific beekeeping, bee boxes, and apiary management',
      'Supplemental agrarian livelihood and sweet revolution',
      'Honey extraction technologies and KVIC procurement linkages',
    ],
    rules: [
      'அறிவியல் பூர்வ தேனீ வளர்ப்பு முறைகள் மற்றும் நேரடி செயல்விளக்கம்.',
      'பயிற்சி பெற்றவர்களுக்கு KVIC சான்றிதழ் வழங்கப்படும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம்.',
    ],
    rulesEn: [
      'Hands-on session with live bee box structures and extraction equipment.',
      'KVIC participation certificate awarded to attendees.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['பயிற்சிப் பங்கேற்பு', 'செயல்முறை புரிதல்'],
    evaluationEn: ['Workshop Engagement', 'Practical Understanding'],
    formUrl: 'https://www.tce.edu',
  },
  {
    id: 'pottery-kumbhar-sashaktikaran',
    title: 'மட்பாண்டத் தொழில் (Kumbhar)',
    titleEn: 'Pottery Empowerment (Kumbhar)',
    titleTa: 'மட்பாண்டத் தொழில் (Kumbhar)',
    image: '/tce-banner.png',
    date: '04 Sep 2026 · 03:30 PM',
    venue: 'TCE கைவினை வளாகம்',
    topics: [
      'மட்பாண்டக் கலைஞர்களுக்கான மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்கள்',
      'சுற்றுச்சூழலுக்கு உகந்த டெரகோட்டா தயாரிப்புகள்',
      'பாரம்பரிய மட்பாண்டக் கைவினைப் பொருட்களின் சந்தை வாய்ப்புகள்',
    ],
    topicsEn: [
      'Modern electric potter wheels and pug mills for terracotta artisans',
      'Zero-plastic, eco-friendly heritage terracotta utility ware',
      'Packaging, branding, and export linkages for pottery craft',
    ],
    rules: [
      'பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்களின் நேரடி செயல்முறை விளக்கம்.',
      'சுற்றுச்சூழலுக்கு உகந்த மண் பாண்டங்கள் தயாரிப்பு பயிற்சி.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம்.',
    ],
    rulesEn: [
      'Live electric wheel throwing and terracotta sculpting demonstration.',
      'Interactive clay shaping masterclass for students.',
      'Registration Fee: Completely Free (No fee required).',
    ],
    evaluation: ['வடிவமைப்பு நயம்', 'கைவினைத் திறன்'],
    evaluationEn: ['Aesthetic Design', 'Craftsmanship Precision'],
    formUrl: 'https://www.tce.edu',
  },
];
