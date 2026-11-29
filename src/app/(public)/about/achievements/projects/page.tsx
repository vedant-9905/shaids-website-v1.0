import type { Metadata } from 'next';
import { BestProjectsClient } from '@/components/client-views/best-projects-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Best Capstone Projects & Innovations',
    description: 'Explore award-winning student capstones, machine learning prototypes, AI research projects, and GitHub repositories developed by AI & DS students at ACPCE.',
    ogDescription: 'Outstanding final-year student engineering projects and AI innovations at ACPCE Navi Mumbai.',
    path: '/about/achievements/projects',
});

export default function BestProjectsPage() {
    return <BestProjectsClient />;
}
