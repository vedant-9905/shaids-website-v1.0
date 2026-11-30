import type { Metadata } from 'next';
import { EventsDetailClient } from '@/components/client-views/events-detail-client';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    return buildPageMetadata({
        title: 'Event Details',
        description: 'View schedule, timings, brochure, snapshot gallery, and registration details for this departmental event at ACPCE.',
        ogDescription: 'Official departmental activity and workshop details from Department of Artificial Intelligence & Data Science, ACPCE.',
        path: `/events/${id}`,
    });
}

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    return <EventsDetailClient params={params} />;
}
