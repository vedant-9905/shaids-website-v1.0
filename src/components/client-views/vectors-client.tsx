'use client';

import { FestDetailTemplate, FestDetailConfig } from '@/components/client-views/fest-detail-template';

const VECTORS_CONFIG: FestDetailConfig = {
    festId: 'vectors',
    titlePrefix: 'VECTORS',
    titleYear: '2026',
    badgeLabel: 'College Flagship Technical Fest',
    description: 'The premier college-wide Technical Symposium. Featuring AI & DS Departmental events, competitive coding arenas, model deployments, and innovation exhibitions.',
    location: 'ACPCE Campus Auditorium & Labs',
    participantsLabel: '500+ Participants',
    typeLabel: 'Annual Technical Fest',
    subEventsHeading: 'Departmental VECTORS Events & Winners',
    galleryHeading: 'VECTORS Captured Moments',
    modalBadgeLabel: 'VECTORS Departmental Sub-Event',
    emptySubEventsMessage: 'Sub-event announcements for VECTORS will be published soon.',
    emptyGalleryMessage: 'Gallery highlights will be uploaded following the conclusion of VECTORS.',
    theme: {
        backLinkHover: 'hover:text-cyan-500',
        bannerBg: 'bg-[#050914]',
        bannerBorder: 'border-cyan-500/30',
        glowBg: 'bg-cyan-500/15',
        topGlare: 'via-cyan-400/30',
        badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
        yearText: 'text-cyan-400',
        useGradientYear: true,
        metaText: 'text-cyan-400',
        accentBar: 'bg-cyan-500',
        cardBorder: 'border-cyan-500/20',
        cardBg: 'bg-white/80 dark:bg-[#070913]/90',
        cardHover: 'hover:border-cyan-500/50 hover:shadow-[0_0_35px_rgba(6,182,212,0.2)]',
        cardTopGlare: 'via-cyan-400/20',
        organizerIcon: 'text-cyan-600 dark:text-cyan-400',
        galleryCount: 'text-cyan-700 dark:text-cyan-400',
        modalBorder: 'border-cyan-500/30',
        modalBg: 'bg-white dark:bg-[#080b18]',
        modalBadge: 'bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
        modalGalleryHeading: 'text-cyan-700 dark:text-cyan-400',
        modalThumbHover: 'hover:border-cyan-400/50',
    },
};

export function VectorsClient() {
    return <FestDetailTemplate config={VECTORS_CONFIG} />;
}
