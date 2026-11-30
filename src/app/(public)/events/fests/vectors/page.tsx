import type { Metadata } from 'next';
import { VectorsClient } from '@/components/client-views/vectors-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'VECTORS 2026 | Flagship Technical Fest',
    description: 'VECTORS 2026 is the annual flagship technical festival of ACPCE featuring competitive coding arenas, AI & DS project showcases, model deployments, and hackathons.',
    ogDescription: 'Explore technical competitions, hackathons, and departmental AI & DS events at ACPCE Navi Mumbai.',
    path: '/events/fests/vectors',
});

export default function VectorsPage() {
    return <VectorsClient />;
}
