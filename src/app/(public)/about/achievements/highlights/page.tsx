import type { Metadata } from 'next';
import { HighlightsClient } from '@/components/client-views/highlights-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Department Accolades & Highlights',
    description: 'National hackathon victories, intercollegiate technical trophies, and high-impact research publications achieved by AI & DS students at ACPCE.',
    ogDescription: 'Explore national and state-level engineering accolades, hackathons, and research awards at ACPCE Navi Mumbai.',
    path: '/about/achievements/highlights',
});

export default function HighlightsAchievementsPage() {
    return <HighlightsClient />;
}
