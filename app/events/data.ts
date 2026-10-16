export interface EventItem {
  id: string;
  eventName: string;
  eventNameEn: string;
  eventNameTa: string;
  clubName: string;
  clubNameEn: string;
  clubNameTa: string;
  eventType: string;
  eventTypeEn: string;
  eventTypeTa: string;
  eventFor: string;
  eventForEn: string;
  eventForTa: string;
  posterPath: string;
  startDateTime: string;
  endDateTime: string;
  pricePerPerson: number;
  participationType: string;
  participationTypeEn: string;
  participationTypeTa: string;
  eventVenue: string;
  eventVenueEn: string;
  eventVenueTa: string;
  shortDescription: string;
  shortDescriptionEn: string;
  shortDescriptionTa: string;
  longDescription: string;
  longDescriptionEn: string;
  longDescriptionTa: string;
  isSpecialEvent: boolean;
  registrationLink: string;
  teamSize: number;
  facultyCoordEmpId?: string;
  facultyCoordName?: string;
  facultyCoordMobile?: string;
  facultyCoordEmail?: string;
}

export type EventListItem = Omit<
  EventItem,
  'longDescription' | 'longDescriptionEn' | 'longDescriptionTa' | 'facultyCoordEmpId' | 'facultyCoordName' | 'facultyCoordMobile' | 'facultyCoordEmail'
>;

export const KVIC_EVENTS: EventItem[] = [
  {
    id: 'speech-competition',
    eventName: 'பேச்சுப்போட்டி (Oratorical Competition)',
    eventNameEn: 'Oratorical Competition',
    eventNameTa: 'பேச்சுப்போட்டி (Oratorical Competition)',
    clubName: 'KVIC & TCE மதுரை',
    clubNameEn: 'KVIC & TCE Madurai',
    clubNameTa: 'KVIC & TCE மதுரை',
    eventType: 'போட்டி (Competition)',
    eventTypeEn: 'Competition',
    eventTypeTa: 'போட்டி (Competition)',
    eventFor: 'Students',
    eventForEn: 'Students',
    eventForTa: 'மாணவர்கள்',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-03T10:00:00',
    endDateTime: '2026-09-03T13:00:00',
    pricePerPerson: 0,
    participationType: 'தனிநபர் (Individual)',
    participationTypeEn: 'Individual',
    participationTypeTa: 'தனிநபர் (Individual)',
    eventVenue: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) அரங்கம்',
    eventVenueEn: 'TCE Madurai Main Auditorium',
    eventVenueTa: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) அரங்கம்',
    shortDescription: 'மேடை அச்சம் தவிர்! பேனாவை ஆயுதமாக்கு! 3 தலைப்புகளில் 3 முதல் 5 நிமிட உரை.',
    shortDescriptionEn: 'Conquer stage fright! Make pen your weapon! 3-5 minute speech on Swadeshi themes.',
    shortDescriptionTa: 'மேடை அச்சம் தவிர்! பேனாவை ஆயுதமாக்கு! 3 தலைப்புகளில் 3 முதல் 5 நிமிட உரை.',
    longDescription: `ஒரு நல்ல பேச்சாளன் உலகையே மாற்றக்கூடிய வல்லமை படைத்தவன். உங்கள் குரல் இந்த மேடையில் ஒலிக்கட்டும்! தயக்கங்களை உடைத்து, தன்நம்பிக்கையோடு களமிறங்குங்கள்.

பேச்சுப்போட்டி தலைப்புகள்:
1. தேசியத்தின் குறியீடு! நவீனத்தின் முகவரி கதர்!
2. சுதந்திரத்தின் அடையாளம்! இன்றைய தலைமுறையின் ஆடை!
3. பாரம்பரியக் கதர்... பாங்கான ஃபேஷன்!

நேரக்கட்டுப்பாடு (Time Limit):
• கால அளவு: ஒவ்வொரு போட்டியாளருக்கும் பேசுவதற்கு 3 முதல் 5 நிமிடங்கள் வழங்கப்படும்.
• எச்சரிக்கை மணி (Warning Bell): 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.
• நேரத்தைக் கடந்து பேசுபவர்களுக்கு மதிப்பெண்கள் குறைக்கப்படும்.

மொழியும் உச்சரிப்பும் (Language & Diction):
• தூய தமிழ்: பேச்சு முற்றிலும் தமிழிலேயே அமைதல் வேண்டும்.
• தெளிவு: சொற்களின் உச்சரிப்புத் தெளிவு, ஒலி நயம் மற்றும் குரல் ஏற்ற இறக்கம் முக்கியமாகக் கருதப்படும்.
• மேடை நாகரிகம்: தரக்குறைவான சொற்கள் பேசுவதற்குத் தடை விதிக்கப்பட்டுள்ளது.

தலைப்பு மற்றும் கருத்துச் செறிவு (Content & Relevance):
• தலைப்புச் சார்ந்த உரை: கொடுக்கப்பட்டத் தலைப்பிற்குட்பட்ட கருத்துகளை மட்டுமே பேச வேண்டும்.
• சொந்தப் படைப்பு: உரை போட்டியாளரின் சொந்தப் படைப்பாக இருக்க வேண்டும். மேடையில் குறிப்புகளைப் பார்த்துப் பேச அனுமதி இல்லை.`,
    longDescriptionEn: `A great orator has the power to change the world. Let your voice echo on this grand stage! Break your hesitations and step up with confidence.

Speech Topics:
1. Symbol of Nationalism! Modern Face of Khadi!
2. Emblem of Freedom! Outfit of Today's Generation!
3. Heritage Khadi... Elegant Fashion!

Time Limit:
• Each participant is allotted 3 to 5 minutes.
• Warning bell at 3rd minute; final bell at 5th minute.
• Exceeding time limit leads to penalty points.

Language & Diction:
• Speech must be delivered with eloquence and clarity.
• Voice modulation, pronunciation, and stage etiquette are key evaluation metrics.
• Reading from paper or notes on stage is strictly prohibited.`,
    longDescriptionTa: `ஒரு நல்ல பேச்சாளன் உலகையே மாற்றக்கூடிய வல்லமை படைத்தவன். உங்கள் குரல் இந்த மேடையில் ஒலிக்கட்டும்! தயக்கங்களை உடைத்து, தன்நம்பிக்கையோடு களமிறங்குங்கள்.

பேச்சுப்போட்டி தலைப்புகள்:
1. தேசியத்தின் குறியீடு! நவீனத்தின் முகவரி கதர்!
2. சுதந்திரத்தின் அடையாளம்! இன்றைய தலைமுறையின் ஆடை!
3. பாரம்பரியக் கதர்... பாங்கான ஃபேஷன்!

நேரக்கட்டுப்பாடு (Time Limit):
• கால அளவு: ஒவ்வொரு போட்டியாளருக்கும் பேசுவதற்கு 3 முதல் 5 நிமிடங்கள் வழங்கப்படும்.
• எச்சரிக்கை மணி (Warning Bell): 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.
• நேரத்தைக் கடந்து பேசுபவர்களுக்கு மதிப்பெண்கள் குறைக்கப்படும்.

மொழியும் உச்சரிப்பும் (Language & Diction):
• தூய தமிழ்: பேச்சு முற்றிலும் தமிழிலேயே அமைதல் வேண்டும்.
• தெளிவு: சொற்களின் உச்சரிப்புத் தெளிவு, ஒலி நயம் மற்றும் குரல் ஏற்ற இறக்கம் முக்கியமாகக் கருதப்படும்.
• மேடை நாகரிகம்: தரக்குறைவான சொற்கள் பேசுவதற்குத் தடை விதிக்கப்பட்டுள்ளது.`,
    isSpecialEvent: true,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
    facultyCoordName: 'மக்கள் கல்வித் திட்டம் ஒருங்கிணைப்பாளர்',
    facultyCoordEmail: 'contact@tce.edu',
  },
  {
    id: 'essay-competition',
    eventName: 'கட்டுரைப்போட்டி (Essay Writing Competition)',
    eventNameEn: 'Essay Writing Competition',
    eventNameTa: 'கட்டுரைப்போட்டி (Essay Writing Competition)',
    clubName: 'KVIC & TCE மதுரை',
    clubNameEn: 'KVIC & TCE Madurai',
    clubNameTa: 'KVIC & TCE மதுரை',
    eventType: 'போட்டி (Competition)',
    eventTypeEn: 'Competition',
    eventTypeTa: 'போட்டி (Competition)',
    eventFor: 'Students',
    eventForEn: 'Students',
    eventForTa: 'மாணவர்கள்',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-03T14:00:00',
    endDateTime: '2026-09-03T16:00:00',
    pricePerPerson: 0,
    participationType: 'தனிநபர் (Individual)',
    participationTypeEn: 'Individual',
    participationTypeTa: 'தனிநபர் (Individual)',
    eventVenue: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) தேர்வு அரங்கம்',
    eventVenueEn: 'TCE Examination Hall',
    eventVenueTa: 'மதுரை தியாகராசர் பொறியியற் கல்லூரி (TCE) தேர்வு அரங்கம்',
    shortDescription: 'கதர், இந்தியப் பொருளாதாரம் மற்றும் சுதேசி சிந்தனைகள் குறித்த நேரடிக் கட்டுரைப்போட்டி.',
    shortDescriptionEn: 'On-campus live essay writing competition on Khadi, Swadeshi philosophy, and Indian economy.',
    shortDescriptionTa: 'கதர், இந்தியப் பொருளாதாரம் மற்றும் சுதேசி சிந்தனைகள் குறித்த நேரடிக் கட்டுரைப்போட்டி.',
    longDescription: `ஒரு நல்ல எழுத்தாளன் சமூகத்தின் திசையையே மாற்றக்கூடிய ஆற்றல் கொண்டவன். உங்கள் சிந்தனைச் சிறகுகளுக்குப் பறக்கக் கற்றுக்கொடுக்கிறது இந்தப் போட்டி!

கட்டுரைப்போட்டி தலைப்புகள்:
1. கதரும் இந்தியப் பொருளாதாரமும்: நேற்றும் இன்றும்
2. தேச விடுதலை முதல் நவீன நாகரிகம் வரை கதரின் பயணம்
3. சுதேசி தத்துவத்தின் மறுமலர்ச்சி: கதர் பார்வையும் ஃபேஷனும்

விதிமுறைகள்:
• சொல் வரம்பு: பள்ளி மாணவர்கள் 300-500 சொற்கள், கல்லூரி / பொதுப்பிரிவினர் 800-1000 சொற்கள்.
• நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம்.
• சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் எழுதப்பட வேண்டும்.`,
    longDescriptionEn: `A great writer has the power to reshape the direction of human society. Give your wings of thought the power to fly!

Essay Writing Topics:
1. Khadi & Indian Economy: Yesterday & Today
2. From Freedom Movement to Modern Civilization: The Journey of Khadi
3. Renaissance of Swadeshi Philosophy: Khadi Vision & Contemporary Fashion

Guidelines:
• Word Count: School students 300-500 words, College students 800-1000 words.
• Duration: 45 minutes to 1 hour on-campus writing.
• Authenticity: Essays must reflect original thoughts without external copying.`,
    longDescriptionTa: `ஒரு நல்ல எழுத்தாளன் சமூகத்தின் திசையையே மாற்றக்கூடிய ஆற்றல் கொண்டவன். உங்கள் சிந்தனைச் சிறகுகளுக்குப் பறக்கக் கற்றுக்கொடுக்கிறது இந்தப் போட்டி!

கட்டுரைப்போட்டி தலைப்புகள்:
1. கதரும் இந்தியப் பொருளாதாரமும்: நேற்றும் இன்றும்
2. தேச விடுதலை முதல் நவீன நாகரிகம் வரை கதரின் பயணம்
3. சுதேசி தத்துவத்தின் மறுமலர்ச்சி: கதர் பார்வையும் ஃபேஷனும்

விதிமுறைகள்:
• சொல் வரம்பு: பள்ளி மாணவர்கள் 300-500 சொற்கள், கல்லூரி / பொதுப்பிரிவினர் 800-1000 சொற்கள்.
• நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம்.
• சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் எழுதப்பட வேண்டும்.`,
    isSpecialEvent: true,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
    facultyCoordName: 'மக்கள் கல்வித் திட்டம் ஒருங்கிணைப்பாளர்',
    facultyCoordEmail: 'contact@tce.edu',
  },
  {
    id: 'khadi-handloom-development',
    eventName: 'கதர் மற்றும் கைத்தறி வளர்ச்சி (Khadi & Handloom Expo)',
    eventNameEn: 'Khadi & Handloom Expo',
    eventNameTa: 'கதர் மற்றும் கைத்தறி வளர்ச்சி (Khadi & Handloom Expo)',
    clubName: 'KVIC - காதி ஆணையம்',
    clubNameEn: 'KVIC Directorate',
    clubNameTa: 'KVIC - காதி ஆணையம்',
    eventType: 'கண்காட்சி (Exhibition)',
    eventTypeEn: 'Exhibition',
    eventTypeTa: 'கண்காட்சி (Exhibition)',
    eventFor: 'All',
    eventForEn: 'Open for All',
    eventForTa: 'அனைவருக்கும் அனுமதி',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-03T09:30:00',
    endDateTime: '2026-09-04T17:00:00',
    pricePerPerson: 0,
    participationType: 'அனைவருக்கும் அனுமதி (Open for All)',
    participationTypeEn: 'Open for All',
    participationTypeTa: 'அனைவருக்கும் அனுமதி (Open for All)',
    eventVenue: 'TCE முதன்மை வளாகம்',
    eventVenueEn: 'TCE Main Campus Arena',
    eventVenueTa: 'TCE முதன்மை வளாகம்',
    shortDescription: 'பாரம்பரிய ராட்டினங்கள் (Charkha) மற்றும் தறிகள் மூலம் நூல் நூற்பு மற்றும் நெசவுத் தொழில் மேம்பாடு.',
    shortDescriptionEn: 'Live Charkha spinning demonstrations, traditional weaving techniques, and modern sustainable eco-fashion.',
    shortDescriptionTa: 'பாரம்பரிய ராட்டினங்கள் (Charkha) மற்றும் தறிகள் மூலம் நூல் நூற்பு மற்றும் நெசவுத் தொழில் மேம்பாடு.',
    longDescription: `இக்கண்காட்சியில் நேரடி ராட்டின செயல்முறை விளக்கம், பாரம்பரிய கைத்தறி நுட்பங்கள் மற்றும் நவீன கதர் ஆடை வடிவமைப்புகள் காட்சிப்படுத்தப்படுகின்றன.`,
    longDescriptionEn: `Live demonstrations of traditional Charkha spinning, heritage handloom weaving looms, and showcase of certified organic eco-friendly khadi apparel.`,
    longDescriptionTa: `இக்கண்காட்சியில் நேரடி ராட்டின செயல்முறை விளக்கம், பாரம்பரிய கைத்தறி நுட்பங்கள் மற்றும் நவீன கதர் ஆடை வடிவமைப்புகள் காட்சிப்படுத்தப்படுகின்றன.`,
    isSpecialEvent: false,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
  },
  {
    id: 'pmegp-scheme-guidance',
    eventName: 'PMEGP திட்டம் - புதிய தொழில் தொடங்குதல் வழிகாட்டல்',
    eventNameEn: 'PMEGP Scheme - Youth Entrepreneurship Seminar',
    eventNameTa: 'PMEGP திட்டம் - புதிய தொழில் தொடங்குதல் வழிகாட்டல்',
    clubName: 'Ministry of MSME & KVIC',
    clubNameEn: 'Ministry of MSME & KVIC',
    clubNameTa: 'Ministry of MSME & KVIC',
    eventType: 'கருத்தரங்கம் (Seminar)',
    eventTypeEn: 'Seminar',
    eventTypeTa: 'கருத்தரங்கம் (Seminar)',
    eventFor: 'Youth & Entrepreneurs',
    eventForEn: 'Youth & Entrepreneurs',
    eventForTa: 'இளைஞர்கள் & தொழில்முனைவோர்',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-04T10:00:00',
    endDateTime: '2026-09-04T12:30:00',
    pricePerPerson: 0,
    participationType: 'பங்கேற்பு (Participation)',
    participationTypeEn: 'Free Participation',
    participationTypeTa: 'பங்கேற்பு (Participation)',
    eventVenue: 'TCE கருத்தரங்கக் கூடம்',
    eventVenueEn: 'TCE Seminar Hall',
    eventVenueTa: 'TCE கருத்தரங்கக் கூடம்',
    shortDescription: 'Prime Minister’s Employment Generation Programme மூலமாகக் கிராமப்புற இளைஞர்களுக்குப் புதிய தொழில் தொடங்கக் கடனுதவியும் மானியமும்.',
    shortDescriptionEn: 'Comprehensive guidance on central subsidies and bank loan approvals to launch new business ventures under PMEGP.',
    shortDescriptionTa: 'Prime Minister’s Employment Generation Programme மூலமாகக் கிராமப்புற இளைஞர்களுக்குப் புதிய தொழில் தொடங்கக் கடனுதவியும் மானியமும்.',
    longDescription: `PMEGP திட்டம்: பிரதமரின் வேலைவாய்ப்பு உருவாக்கத் திட்டம் மூலமாகக் கிராமப்புற இளைஞர்களுக்குப் புதிய தொழில் தொடங்கக் கடனுதவியும் மத்திய அரசு மானியமும் வழங்குதல்.`,
    longDescriptionEn: `Prime Minister’s Employment Generation Programme (PMEGP) offers major government subsidies and bank loan sanctions for youth to launch micro and small manufacturing/service enterprises.`,
    longDescriptionTa: `PMEGP திட்டம்: பிரதமரின் வேலைவாய்ப்பு உருவாக்கத் திட்டம் மூலமாகக் கிராமப்புற இளைஞர்களுக்குப் புதிய தொழில் தொடங்கக் கடனுதவியும் மத்திய அரசு மானியமும் வழங்குதல்.`,
    isSpecialEvent: false,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
  },
  {
    id: 'honey-mission',
    eventName: 'தேனீ வளர்ப்பு திட்டம் (Honey Mission)',
    eventNameEn: 'Honey Mission & Beekeeping Workshop',
    eventNameTa: 'தேனீ வளர்ப்பு திட்டம் (Honey Mission)',
    clubName: 'KVIC Honey Mission',
    clubNameEn: 'KVIC Honey Mission',
    clubNameTa: 'KVIC Honey Mission',
    eventType: 'பயிற்சி (Training)',
    eventTypeEn: 'Workshop / Training',
    eventTypeTa: 'பயிற்சி (Training)',
    eventFor: 'Farmers & Youth',
    eventForEn: 'Farmers & Students',
    eventForTa: 'விவசாயிகள் & மாணவர்கள்',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-04T13:30:00',
    endDateTime: '2026-09-04T15:30:00',
    pricePerPerson: 0,
    participationType: 'பயிற்சி முகாம் (Training Camp)',
    participationTypeEn: 'Training Camp',
    participationTypeTa: 'பயிற்சி முகாம் (Training Camp)',
    eventVenue: 'TCE பயிலரங்க அரங்கம்',
    eventVenueEn: 'TCE Workshop Center',
    eventVenueTa: 'TCE பயிலரங்க அரங்கம்',
    shortDescription: 'கிராமப்புற விவசாயிகளின் வருமானத்தைப் பெருக்கத் தேனீ வளர்ப்புப் பெட்டிகள் மற்றும் பயிற்சிகளை வழங்குதல்.',
    shortDescriptionEn: 'Modern beekeeping techniques, apiary management, and sweet revolution livelihood enhancement.',
    shortDescriptionTa: 'கிராமப்புற விவசாயிகளின் வருமானத்தைப் பெருக்கத் தேனீ வளர்ப்புப் பெட்டிகள் மற்றும் பயிற்சிகளை வழங்குதல்.',
    longDescription: `அறிவியல் பூர்வ தேனீ வளர்ப்பு முறைகள், காலனிகளைப் பராமரித்தல் மற்றும் KVIC வழங்கும் ஆதரவுத் திட்டங்கள்.`,
    longDescriptionEn: `Scientific beekeeping techniques, apiary management, wax processing, and government subsidies under KVIC Honey Mission.`,
    longDescriptionTa: `அறிவியல் பூர்வ தேனீ வளர்ப்பு முறைகள், காலனிகளைப் பராமரித்தல் மற்றும் KVIC வழங்கும் ஆதரவுத் திட்டங்கள்.`,
    isSpecialEvent: false,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
  },
  {
    id: 'pottery-kumbhar-sashaktikaran',
    eventName: 'மட்பாண்டத் தொழில் (Kumbhar Sashaktikaran Yojana)',
    eventNameEn: 'Pottery Empowerment (Kumbhar Sashaktikaran)',
    eventNameTa: 'மட்பாண்டத் தொழில் (Kumbhar Sashaktikaran Yojana)',
    clubName: 'KVIC மட்பாண்ட மேம்பாட்டுப் பிரிவு',
    clubNameEn: 'KVIC Pottery Development Wing',
    clubNameTa: 'KVIC மட்பாண்ட மேம்பாட்டுப் பிரிவு',
    eventType: 'செயல்முறை அரங்கம் (Demonstration)',
    eventTypeEn: 'Demonstration',
    eventTypeTa: 'செயல்முறை அரங்கம் (Demonstration)',
    eventFor: 'Artisans & All',
    eventForEn: 'Artisans & All',
    eventForTa: 'கலைஞர்கள் & அனைவரும்',
    posterPath: '/bg.svg',
    startDateTime: '2026-09-04T15:30:00',
    endDateTime: '2026-09-04T17:30:00',
    pricePerPerson: 0,
    participationType: 'செயல்விளக்கம் (Demonstration)',
    participationTypeEn: 'Live Demo',
    participationTypeTa: 'செயல்விளக்கம் (Demonstration)',
    eventVenue: 'TCE கைவினை வளாகம்',
    eventVenueEn: 'TCE Craft Center',
    eventVenueTa: 'TCE கைவினை வளாகம்',
    shortDescription: 'பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்கள் மூலம் வாழ்வாதார உயர்வு.',
    shortDescriptionEn: 'Live terracotta craftsmanship, electric potter wheel demonstrations, and modern utility ceramic design.',
    shortDescriptionTa: 'பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்கள் மூலம் வாழ்வாதார உயர்வு.',
    longDescription: `பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்களை வழங்கி அவர்களின் வாழ்வாதாரத்தை உயர்த்தும் கும்பா சசக்திகரன் திட்டம்.`,
    longDescriptionEn: `Empowering traditional clay potters with motorized electric wheels, pug mills, and contemporary market exposure.`,
    longDescriptionTa: `பாரம்பரிய மட்பாண்டக் கலைஞர்களுக்கு மின்சாரச் சக்கரங்கள் மற்றும் நவீன உபகரணங்களை வழங்கி அவர்களின் வாழ்வாதாரத்தை உயர்த்தும் கும்பா சசக்திகரன் திட்டம்.`,
    isSpecialEvent: false,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
  },
];

function toListItem(e: EventItem): EventListItem {
  return {
    id: e.id,
    eventName: e.eventName,
    eventNameEn: e.eventNameEn,
    eventNameTa: e.eventNameTa,
    clubName: e.clubName,
    clubNameEn: e.clubNameEn,
    clubNameTa: e.clubNameTa,
    eventType: e.eventType,
    eventTypeEn: e.eventTypeEn,
    eventTypeTa: e.eventTypeTa,
    eventFor: e.eventFor,
    eventForEn: e.eventForEn,
    eventForTa: e.eventForTa,
    posterPath: e.posterPath,
    startDateTime: e.startDateTime,
    endDateTime: e.endDateTime,
    pricePerPerson: e.pricePerPerson,
    participationType: e.participationType,
    participationTypeEn: e.participationTypeEn,
    participationTypeTa: e.participationTypeTa,
    eventVenue: e.eventVenue,
    eventVenueEn: e.eventVenueEn,
    eventVenueTa: e.eventVenueTa,
    shortDescription: e.shortDescription,
    shortDescriptionEn: e.shortDescriptionEn,
    shortDescriptionTa: e.shortDescriptionTa,
    isSpecialEvent: e.isSpecialEvent,
    registrationLink: e.registrationLink,
    teamSize: e.teamSize,
  };
}

export async function fetchEvents(): Promise<EventItem[]> {
  return KVIC_EVENTS;
}

export async function fetchEventsList(): Promise<EventListItem[]> {
  return KVIC_EVENTS.map(toListItem);
}

export function posterUrl(posterPath: string): string {
  return posterPath || '/bg.svg';
}

export function formatEventDate(iso: string, lang: 'en' | 'ta' = 'ta'): string {
  const d = new Date(iso);
  const locale = lang === 'ta' ? 'ta-IN' : 'en-IN';
  return d.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
}

export function formatEventTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function formatEventWindow(startIso: string, endIso: string, lang: 'en' | 'ta' = 'ta'): string {
  const start = new Date(startIso);
  const end = new Date(endIso);
  const sameDay = start.toDateString() === end.toDateString();
  if (sameDay) {
    return `${formatEventDate(startIso, lang)} · ${formatEventTime(startIso)} – ${formatEventTime(endIso)}`;
  }
  return `${formatEventDate(startIso, lang)} ${formatEventTime(startIso)} – ${formatEventDate(endIso, lang)} ${formatEventTime(endIso)}`;
}

export function formatPrice(price: number, lang: 'en' | 'ta' = 'ta'): string {
  if (price === 0) {
    return lang === 'en' ? 'Free Entry' : 'இலவசம் (Free)';
  }
  return `₹${price}`;
}
