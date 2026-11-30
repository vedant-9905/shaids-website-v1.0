import type { Metadata } from 'next';
import { TeamIndividualClient } from '@/components/client-views/team-individual-client';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    return buildPageMetadata({
        title: 'Student Profile',
        description: 'View detailed student profile, academic background, tech skills, and achievements at SHAIDS ACPCE.',
        ogDescription: 'Student portfolio and profile at Department of Artificial Intelligence & Data Science, ACPCE.',
        path: `/team/individual/${id}`,
    });
}

export default function TeamMemberPage({ params }: { params: Promise<{ id: string }> }) {
    return <TeamIndividualClient params={params} />;
}
