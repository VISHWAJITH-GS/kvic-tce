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
  duration?: string;
  language?: string;
  wordLimit?: string;
}

export const EVENTS_DATA: GalleryEvent[] = [
  {
    id: 'speech-competition',
    title: 'பேச்சுப் போட்டி',
    titleEn: 'Speech Competition',
    titleTa: 'பேச்சுப் போட்டி',
    image: '/speech.png',
    date: 'விரைவில் அறிவிக்கப்படும்',
    venue: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    topics: [
      'காதி, தேசிய அடையாளம், சுதந்திரப் போராட்டம் மற்றும் நவீன ஆடை அலங்காரத்தில் காதியின் பங்கு',
    ],
    topicsEn: [
      'Role of Khadi in National Identity, Freedom Struggle, and Modern Fashion',
    ],
    rules: [
      'நேரம்: 3–5 நிமிடங்கள்.',
      'மொழி: தமிழ் மட்டும்.',
      'விதிமுறை: குறிப்புகளைப் பார்க்காமல் பேச வேண்டும்.',
      'எச்சரிக்கை மணி: 3-வது நிமிடத்தில் முதல் எச்சரிக்கை மணி அடிக்கப்படும்; 5-வது நிமிடத்தில் இறுதி மணி அடிக்கப்படும்.',
      'நேரத்தைக் கடந்து பேசுபவர்களுக்கு மதிப்பெண்கள் குறைக்கப்படும்.',
      'சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் பேச வேண்டும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம்.',
    ],
    rulesEn: [
      'Duration: 3–5 minutes.',
      'Language: Tamil only.',
      'Rule: Must speak without looking at notes/paper.',
      'Warning Bell: Warning bell at 3rd minute, final bell at 5th minute.',
      'Penalty: Marks deducted for exceeding time limit.',
      'Original Content: Speech must reflect original thoughts in pure Tamil.',
      'Registration Fee: Free of cost.',
    ],
    evaluation: ['உச்சரிப்புத் தெளிவு', 'கருத்துச் செறிவு', 'குரல் ஏற்ற இறக்கம்', 'மேடைத் தன்னம்பிக்கை'],
    evaluationEn: ['Clarity of Diction', 'Depth of Thought', 'Voice Modulation', 'Stage Confidence'],
    formUrl: 'https://www.tce.edu',
    duration: '3–5 நிமிடங்கள்',
    language: 'தமிழ் மட்டும்',
  },
  {
    id: 'essay-competition',
    title: 'கட்டுரைப் போட்டி',
    titleEn: 'Essay Competition',
    titleTa: 'கட்டுரைப் போட்டி',
    image: '/essay.png',
    date: 'விரைவில் அறிவிக்கப்படும்',
    venue: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை',
    topics: [
      'இந்தியப் பொருளாதாரத்தில் காதியின் பங்கு.',
      'சுதந்திரப் போராட்டத்திலிருந்து நவீன நாகரிகம் வரை காதியின் பயணம்.',
      'சுதேசி கொள்கையின் மறுமலர்ச்சி.',
    ],
    topicsEn: [
      'Role of Khadi in Indian Economy.',
      'Journey of Khadi: From Freedom Struggle to Modern Civilization.',
      'Renaissance of Swadeshi Philosophy.',
    ],
    rules: [
      'சொல் வரம்பு: 800–1,000 சொற்கள்.',
      'நேரம்: 45 நிமிடங்கள் முதல் 1 மணி நேரம் வரை.',
      'விதிமுறை: சொந்தமாக எழுத வேண்டும்.',
      'அமைப்பு: முன்னுரை, உடற்பகுதி, முடிவுரை ஆகியவற்றுடன் கட்டுரை அமைய வேண்டும்.',
      'சொந்தப் படைப்பு: அசல் சிந்தனையுடன் பிழையற்ற தமிழில் எழுதப்பட வேண்டும்.',
      'பதிவு கட்டணம்: முற்றிலும் இலவசம்.',
    ],
    rulesEn: [
      'Word Limit: 800–1,000 words.',
      'Duration: 45 minutes to 1 hour.',
      'Rule: Must be written independently (original work).',
      'Structure: Essay should consist of Introduction, Body, and Conclusion.',
      'Language: Should be written in error-free Tamil.',
      'Registration Fee: Free of cost.',
    ],
    evaluation: ['மொழி நடை', 'கருத்து ஆழம்', 'கட்டமைப்பு', 'சுய சிந்தனை'],
    evaluationEn: ['Language & Grammar', 'Depth of Thought', 'Structure', 'Originality'],
    formUrl: 'https://www.tce.edu',
    duration: '45 நிமிடம் – 1 மணி நேரம்',
    language: 'தமிழ் மட்டும்',
    wordLimit: '800–1,000 சொற்கள்',
  },
];
