import type { Metadata } from 'next';
import { StaffDetailClient } from '@/components/client-views/staff-detail-client';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    return buildPageMetadata({
        title: 'Faculty Profile',
        description: 'View qualifications, specialization, research domains, and academic publications of faculty in AI & DS at ACPCE.',
        ogDescription: 'Faculty directory profile in Department of Artificial Intelligence & Data Science, ACPCE.',
        path: `/staff/${id}`,
    });
}

export default function StaffDetailPage({ params }: { params: Promise<{ id: string }> }) {
    return <StaffDetailClient params={params} />;
}
