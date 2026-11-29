import type { Metadata } from 'next';
import { AboutOverviewClient } from '@/components/client-views/about-overview-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Department Overview',
    description: 'Learn about the history, vision, mission, PEOs, PSOs, and core technical domains of the Department of Artificial Intelligence & Data Science at ACPCE.',
    ogDescription: 'Explore the vision, mission, learning outcomes, and technical domains in AI & DS at ACPCE Navi Mumbai.',
    path: '/about/overview',
});

export default function DepartmentOverviewPage() {
    return <AboutOverviewClient />;
}
