import type { Metadata } from 'next';
import { EventsClient } from '@/components/client-views/events-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Events & Workshops',
    description: 'Explore upcoming and completed hackathons, technical workshops, guest seminars, and flagship fests organized by the AI & DS Department at ACPCE.',
    ogDescription: 'Discover technical workshops, hackathons, seminars, and fests organized by the Department of AI & DS at ACPCE Navi Mumbai.',
    path: '/events',
});

export default function EventsPage() {
    return <EventsClient />;
}
