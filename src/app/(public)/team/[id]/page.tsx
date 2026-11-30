import type { Metadata } from 'next';
import { TeamDetailClient } from '@/components/client-views/team-detail-client';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    return buildPageMetadata({
        title: 'Team Member Profile',
        description: 'View student profile, committee role, contributions, and social portfolios at SHAIDS ACPCE.',
        ogDescription: 'Student leader and committee member at Department of AI & DS, ACPCE.',
        path: `/team/${id}`,
    });
}

export default function TeamMemberDetailPage({ params }: { params: Promise<{ id: string }> }) {
    return <TeamDetailClient params={params} />;
}
