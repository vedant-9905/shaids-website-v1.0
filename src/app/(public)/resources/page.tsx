import type { Metadata } from 'next';
import { ResourcesClient } from '@/components/client-views/resources-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Student Resources & Study Materials',
    description: 'Access curated notes, roadmaps, lab manuals, question banks, and learning tools curated for students in Artificial Intelligence & Data Science at ACPCE.',
    ogDescription: 'Comprehensive study materials, syllabi, and coding roadmaps for AI & DS engineering students at ACPCE.',
    path: '/resources',
});

export default function ResourcesPage() {
    return <ResourcesClient />;
}
