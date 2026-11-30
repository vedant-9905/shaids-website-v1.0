'use client';

import { FestDetailTemplate, FestDetailConfig } from '@/components/client-views/fest-detail-template';

const KURUKSHETRA_CONFIG: FestDetailConfig = {
    festId: 'kurukshetra',
    titlePrefix: 'KURUKSHETRA',
    titleYear: '2026',
    badgeLabel: 'Annual Flagship Sports Fest',
    description: 'The ultimate battleground of athletic spirit, team strategy, box cricket leagues, and competitive e-sports arenas.',
    location: 'College Sports Ground & Turf',
    participantsLabel: '400+ Athletes',
    typeLabel: 'Annual Sports Fest',
    subEventsHeading: 'Departmental KURUKSHETRA Events & Winners',
    galleryHeading: 'KURUKSHETRA Captured Moments',
    modalBadgeLabel: 'KURUKSHETRA Departmental Sub-Event',
    emptySubEventsMessage: 'Sub-event announcements for KURUKSHETRA will be published soon.',
    emptyGalleryMessage: 'Gallery highlights will be uploaded following the conclusion of KURUKSHETRA.',
    theme: {
        backLinkHover: 'hover:text-emerald-500',
        bannerBg: 'bg-[#04120a]',
        bannerBorder: 'border-emerald-500/30',
        glowBg: 'bg-emerald-500/15',
        topGlare: 'via-emerald-400/30',
        badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        yearText: 'text-emerald-400',
        metaText: 'text-emerald-400',
        accentBar: 'bg-emerald-500',
        cardBorder: 'border-emerald-500/20',
        cardBg: 'bg-white/80 dark:bg-[#061009]/90',
        cardHover: 'hover:border-emerald-500/50 hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]',
        cardTopGlare: 'via-emerald-400/20',
        organizerIcon: 'text-emerald-600 dark:text-emerald-400',
        galleryCount: 'text-emerald-700 dark:text-emerald-400',
        modalBorder: 'border-emerald-500/30',
        modalBg: 'bg-white dark:bg-[#05110a]',
        modalBadge: 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
        modalGalleryHeading: 'text-emerald-700 dark:text-emerald-400',
        modalThumbHover: 'hover:border-emerald-400/50',
    },
};

export function KurukshetraClient() {
    return <FestDetailTemplate config={KURUKSHETRA_CONFIG} />;
}
