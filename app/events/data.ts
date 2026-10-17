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
    eventName: 'பேச்சுப் போட்டி (Speech Competition)',
    eventNameEn: 'Speech Competition',
    eventNameTa: 'பேச்சுப் போட்டி',
    clubName: 'KVIC & TCE மதுரை',
    clubNameEn: 'KVIC & TCE Madurai',
    clubNameTa: 'KVIC & TCE மதுரை',
    eventType: 'போட்டி (Competition)',
    eventTypeEn: 'Competition',
    eventTypeTa: 'போட்டி (Competition)',
    eventFor: 'Students',
    eventForEn: 'Students',
    eventForTa: 'மாணவர்கள்',
    posterPath: '/speech.png',
    startDateTime: '2026-09-03T10:00:00',
    endDateTime: '2026-09-03T13:00:00',
    pricePerPerson: 0,
    participationType: 'தனிநபர் (Individual)',
    participationTypeEn: 'Individual',
    participationTypeTa: 'தனிநபர் (Individual)',
    eventVenue: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    eventVenueEn: 'Thiagarajar College of Engineering (TCE), Madurai',
    eventVenueTa: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    shortDescription: 'காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு.',
    shortDescriptionEn: 'Speech competition on Khadi, National Identity, Freedom Struggle, and Modern Fashion.',
    shortDescriptionTa: 'காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு.',
    longDescription: `பேச்சுப் போட்டி தலைப்புகள்:
• காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு.

விதிமுறைகள்:
• நேரம்: 3–5 நிமிடங்கள்.
• மொழி: தமிழ் மட்டும்.
• விதிமுறை: குறிப்புகளைப் பார்க்காமல் பேச வேண்டும்.
• எச்சரிக்கை மணி: 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.
• சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் பேச வேண்டும்.`,
    longDescriptionEn: `Speech Competition Topics:
• Role of Khadi in National Identity, Freedom Struggle, and Modern Fashion.

Rules:
• Duration: 3–5 minutes.
• Language: Tamil only.
• Rule: Must speak without referring to notes.
• Warning Bell: Warning bell at 3rd minute, final bell at 5th minute.
• Original Content: Speech must reflect original thoughts in pure Tamil.`,
    longDescriptionTa: `பேச்சுப் போட்டி தலைப்புகள்:
• காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு.

விதிமுறைகள்:
• நேரம்: 3–5 நிமிடங்கள்.
• மொழி: தமிழ் மட்டும்.
• விதிமுறை: குறிப்புகளைப் பார்க்காமல் பேச வேண்டும்.
• எச்சரிக்கை மணி: 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.
• சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் பேச வேண்டும்.`,
    isSpecialEvent: true,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
    facultyCoordName: 'நிகழ்ச்சி ஒருங்கிணைப்பாளர்',
    facultyCoordEmail: 'contact@tce.edu',
  },
  {
    id: 'essay-competition',
    eventName: 'கட்டுரைப் போட்டி (Essay Competition)',
    eventNameEn: 'Essay Writing Competition',
    eventNameTa: 'கட்டுரைப் போட்டி',
    clubName: 'KVIC & TCE மதுரை',
    clubNameEn: 'KVIC & TCE Madurai',
    clubNameTa: 'KVIC & TCE மதுரை',
    eventType: 'போட்டி (Competition)',
    eventTypeEn: 'Competition',
    eventTypeTa: 'போட்டி (Competition)',
    eventFor: 'Students',
    eventForEn: 'Students',
    eventForTa: 'மாணவர்கள்',
    posterPath: '/essay.png',
    startDateTime: '2026-09-03T14:00:00',
    endDateTime: '2026-09-03T16:00:00',
    pricePerPerson: 0,
    participationType: 'தனிநபர் (Individual)',
    participationTypeEn: 'Individual',
    participationTypeTa: 'தனிநபர் (Individual)',
    eventVenue: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    eventVenueEn: 'Thiagarajar College of Engineering (TCE), Madurai',
    eventVenueTa: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    shortDescription: 'இந்தியப் பொருளாதாரம், சுதந்திரப் போராட்டம் முதல் நவீன நாகரிகம் வரை காதியின் பயணம், சுதேசி கொள்கையின் மறுமலர்ச்சி.',
    shortDescriptionEn: 'Essay competition on Role of Khadi in Indian Economy, Journey of Khadi, and Swadeshi Revival.',
    shortDescriptionTa: 'இந்தியப் பொருளாதாரம், சுதந்திரப் போராட்டம் முதல் நவீன நாகரிகம் வரை காதியின் பயணம், சுதேசி கொள்கையின் மறுமலர்ச்சி.',
    longDescription: `கட்டுரைப் போட்டி தலைப்புகள்:
1. இந்தியப் பொருளாதாரத்தில் காதியின் பங்கு.
2. சுதந்திரப் போராட்டத்திலிருந்து நவீன நாகரிகம் வரை காதியின் பயணம்.
3. சுதேசி கொள்கையின் மறுமலர்ச்சி.

விதிமுறைகள்:
• சொல் வரம்பு: 800–1,000 சொற்கள்.
• நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம் வரை.
• விதிமுறை: சொந்தமாக எழுத வேண்டும்.
• அமைப்பு: முன்னுரை, உடற்பகுதி, முடிவுரை ஆகியவற்றுடன் கட்டுரை அமைய வேண்டும்.`,
    longDescriptionEn: `Essay Writing Topics:
1. Role of Khadi in Indian Economy.
2. The Journey of Khadi: From Freedom Struggle to Modern Civilization.
3. Renaissance of Swadeshi Philosophy.

Guidelines:
• Word Count: 800–1,000 words.
• Duration: 45 minutes to 1 hour.
• Rule: Must be written independently (original thoughts).
• Structure: Essay must include introduction, body, and conclusion.`,
    longDescriptionTa: `கட்டுரைப் போட்டி தலைப்புகள்:
1. இந்தியப் பொருளாதாரத்தில் காதியின் பங்கு.
2. சுதந்திரப் போராட்டத்திலிருந்து நவீன நாகரிகம் வரை காதியின் பயணம்.
3. சுதேசி கொள்கையின் மறுமலர்ச்சி.

விதிமுறைகள்:
• சொல் வரம்பு: 800–1,000 சொற்கள்.
• நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம் வரை.
• விதிமுறை: சொந்தமாக எழுத வேண்டும்.
• அமைப்பு: முன்னுரை, உடற்பகுதி, முடிவுரை ஆகியவற்றுடன் கட்டுரை அமைய வேண்டும்.`,
    isSpecialEvent: true,
    registrationLink: 'https://www.tce.edu',
    teamSize: 1,
    facultyCoordName: 'நிகழ்ச்சி ஒருங்கிணைப்பாளர்',
    facultyCoordEmail: 'contact@tce.edu',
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
  return posterPath || '/tce-banner.png';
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
