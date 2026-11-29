import type { Metadata } from 'next';
import { NptelClient } from '@/components/client-views/nptel-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'NPTEL Elite Certifications',
    description: 'National Level SWAYAM NPTEL elite certifications, course completion percentiles, and gold medalists from AI & DS students and faculty at ACPCE.',
    ogDescription: 'National Level SWAYAM NPTEL achievements by students and faculty in AI & Data Science at ACPCE Navi Mumbai.',
    path: '/about/achievements/nptel',
});

export default function NptelAchievementsPage() {
    return <NptelClient />;
}
