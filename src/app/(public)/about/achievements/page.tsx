import type { Metadata } from 'next';
import { AchievementsClient } from '@/components/client-views/achievements-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Achievements & Academic Toppers',
    description: 'Explore academic rank holders, semester toppers, NPTEL elite certifications, domain awards, and student research capstones in AI & DS at ACPCE.',
    ogDescription: 'Celebrate departmental milestones, academic rank holders, and student projects at ACPCE Navi Mumbai.',
    path: '/about/achievements',
});

export default function AchievementsPage() {
    return <AchievementsClient />;
}
