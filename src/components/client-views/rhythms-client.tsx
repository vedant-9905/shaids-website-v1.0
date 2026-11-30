'use client';

import { FestDetailTemplate, FestDetailConfig } from '@/components/client-views/fest-detail-template';

const RHYTHMS_CONFIG: FestDetailConfig = {
    festId: 'rhythms',
    titlePrefix: 'RHYTHMS',
    titleYear: '2026',
    badgeLabel: 'Annual Flagship Cultural Fest',
    description: 'The annual grand celebration of music, dance, theater, fashion runway, and artistic talent.',
    location: 'Main Campus Open Amphitheater',
    participantsLabel: '1000+ Attendees',
    typeLabel: 'Annual Cultural Fest',
    subEventsHeading: 'Departmental RHYTHMS Events & Winners',
    galleryHeading: 'RHYTHMS Captured Moments',
    modalBadgeLabel: 'RHYTHMS Departmental Sub-Event',
    emptySubEventsMessage: 'Sub-event announcements for RHYTHMS will be published soon.',
    emptyGalleryMessage: 'Gallery highlights will be uploaded following the conclusion of RHYTHMS.',
    theme: {
        backLinkHover: 'hover:text-pink-500',
        bannerBg: 'bg-[#12040b]',
        bannerBorder: 'border-pink-500/30',
        glowBg: 'bg-pink-500/15',
        topGlare: 'via-pink-400/30',
        badge: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
        yearText: 'text-pink-400',
        metaText: 'text-pink-400',
        accentBar: 'bg-pink-500',
        cardBorder: 'border-pink-500/20',
        cardBg: 'bg-white/80 dark:bg-[#12050b]/90',
        cardHover: 'hover:border-pink-500/50 hover:shadow-[0_0_35px_rgba(236,72,153,0.2)]',
        cardTopGlare: 'via-pink-400/20',
        organizerIcon: 'text-pink-600 dark:text-pink-400',
        galleryCount: 'text-pink-700 dark:text-pink-400',
        modalBorder: 'border-pink-500/30',
        modalBg: 'bg-white dark:bg-[#14060d]',
        modalBadge: 'bg-pink-500/10 dark:bg-pink-500/20 text-pink-700 dark:text-pink-400 border-pink-500/30',
        modalGalleryHeading: 'text-pink-700 dark:text-pink-400',
        modalThumbHover: 'hover:border-pink-400/50',
    },
};

export function RhythmsClient() {
    return <FestDetailTemplate config={RHYTHMS_CONFIG} />;
}
