import type { Metadata } from 'next';
import { RhythmsClient } from '@/components/client-views/rhythms-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'RHYTHMS 2026 | Annual Cultural Fest',
    description: 'RHYTHMS 2026 is the annual cultural extravaganza of ACPCE celebrating music, dance, theater, art, and fashion shows across the engineering campus.',
    ogDescription: 'ACPCE Annual Cultural Festival featuring musical performances, dance battles, and departmental celebrations in Navi Mumbai.',
    path: '/events/fests/rhythms',
});

export default function RhythmsPage() {
    return <RhythmsClient />;
}
