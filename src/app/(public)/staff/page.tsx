import type { Metadata } from 'next';
import { StaffClient } from '@/components/client-views/staff-client';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Faculty & Staff Directory',
    description: 'Explore the distinguished faculty members of the Department of Artificial Intelligence & Data Science at ACPCE, their research domains, expertise, and contact information.',
    ogDescription: 'Explore the faculty profiles, qualifications, and research areas in the Department of AI & DS at ACPCE.',
    path: '/staff',
});

export default function StaffPage() {
    return <StaffClient />;
}
