import { Suspense } from 'react';
import EventsContent from './EventsContent';
import { fetchEventsList } from './data';
import UnderMaintenance from '../components/UnderMaintenance';
import { EVENTS_MAINTENANCE } from '../maintenance';

export const revalidate = 900;

export const metadata = {
  title: 'KVIC – காதி விழிப்புணர்வு மற்றும் கிராமப்புற மேம்பாட்டு நிகழ்ச்சி | தியாகராஜர் பொறியியல் கல்லூரி (TCE)',
  description: 'தியாகராஜர் பொறியியல் கல்லூரி (TCE), மதுரை - காதி விழிப்புணர்வு நிகழ்ச்சி, பேச்சுப் போட்டி மற்றும் கட்டுரைப் போட்டி விவரங்கள்.',
};

export default async function EventsPage() {
  if (EVENTS_MAINTENANCE) return <UnderMaintenance title="நிகழ்வுகள்" />;

  const events = await fetchEventsList();
  return (
    <Suspense>
      <EventsContent events={events} />
    </Suspense>
  );
}
