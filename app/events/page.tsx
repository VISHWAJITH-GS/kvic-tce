import { Suspense } from 'react';
import EventsContent from './EventsContent';
import { fetchEventsList } from './data';
import UnderMaintenance from '../components/UnderMaintenance';
import { EVENTS_MAINTENANCE } from '../maintenance';

export const revalidate = 900;

export const metadata = {
  title: 'நிகழ்வுகள் & போட்டிகள் | மக்கள் கல்வித் திட்டம்',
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
