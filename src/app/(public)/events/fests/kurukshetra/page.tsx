import type { Metadata } from 'next';
import { KurukshetraClient } from '@/components/client-views/kurukshetra-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'KURUKSHETRA 2026 | Annual Sports Fest',
    description: 'KURUKSHETRA 2026 is the premier annual sports festival at ACPCE featuring turf football, box cricket leagues, athletic tournaments, and competitive gaming arenas.',
    ogDescription: 'Annual departmental sports championship, team events, and tournament galleries at ACPCE Navi Mumbai.',
    path: '/events/fests/kurukshetra',
});

export default function KurukshetraPage() {
    return <KurukshetraClient />;
}
