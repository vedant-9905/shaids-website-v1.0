'use client';

import Image from 'next/image';
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, Calendar, MapPin, Users, Crown, UserCheck, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useContent, FestSubEvent } from '@/context/content-context';
import { FestGalleryMarquee } from '@/components/ui/fest-gallery-marquee';
import { useDialogBehavior } from '@/lib/use-dialog';

const ImageLightbox = dynamic(
    () => import('@/components/ui/image-lightbox').then(mod => mod.ImageLightbox),
    { ssr: false }
);

export interface FestDetailConfig {
    festId: 'vectors' | 'kurukshetra' | 'rhythms';
    titlePrefix: string;
    titleYear: string;
    badgeLabel: string;
    description: string;
    location: string;
    participantsLabel: string;
    typeLabel: string;
    subEventsHeading: string;
    galleryHeading: string;
    modalBadgeLabel: string;
    emptyGalleryMessage: string;
    emptySubEventsMessage: string;
    theme: {
        backLinkHover: string;
        bannerBg: string;
        bannerBorder: string;
        glowBg: string;
        topGlare: string;
        badge: string;
        yearText: string;
        metaText: string;
        accentBar: string;
        cardBorder: string;
        cardBg: string;
        cardHover: string;
        cardTopGlare: string;
        organizerIcon: string;
        galleryCount: string;
        modalBorder: string;
        modalBg: string;
        modalBadge: string;
        modalGalleryHeading: string;
        modalThumbHover: string;
        useGradientYear?: boolean;
    };
}

export function FestDetailTemplate({ config }: { config: FestDetailConfig }) {
    const { festSubEvents, festGalleries } = useContent();

    const subEvents = (festSubEvents || []).filter(e => e.festId === config.festId);
    const gallery = festGalleries?.[config.festId] || [];

    const [selectedSubEvent, setSelectedSubEvent] = useState<FestSubEvent | null>(null);
    const [lightboxState, setLightboxState] = useState<{ images: string[]; index: number } | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useDialogBehavior(
        Boolean(selectedSubEvent),
        () => setSelectedSubEvent(null),
        modalRef
    );

    const t = config.theme;

    return (
        <div className="relative container mx-auto px-4 pt-32 pb-24 max-w-6xl space-y-12 overflow-x-clip">
            {/* Top Navigation */}
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex items-center justify-between"
            >
                <Link href="/events" className={`inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground ${t.backLinkHover} transition-colors group font-medium py-1`}>
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                    Back to Events
                </Link>
            </motion.div>

            {/* Banner Section */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className={`relative rounded-[2.5rem] overflow-hidden border ${t.bannerBorder} ${t.bannerBg} shadow-2xl p-8 md:p-14`}
            >
                <div className={`absolute top-0 right-0 w-96 h-96 ${t.glowBg} rounded-full blur-3xl pointer-events-none`} aria-hidden="true" />
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${t.topGlare} to-transparent pointer-events-none`} aria-hidden="true" />

                <div className="relative z-10 max-w-3xl space-y-6">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className={`inline-block px-4 py-1.5 rounded-full text-xs font-black border uppercase tracking-[0.25em] ${t.badge}`}
                    >
                        {config.badgeLabel}
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="text-4xl md:text-6xl font-black tracking-tighter text-white leading-tight"
                    >
                        {config.titlePrefix}{' '}
                        <span className={t.useGradientYear ? 'text-gradient' : t.yearText}>
                            {config.titleYear}
                        </span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-zinc-300 text-base md:text-lg leading-relaxed"
                    >
                        {config.description}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.25 }}
                        className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-zinc-300"
                    >
                        <span className={`flex items-center gap-2 ${t.metaText}`}><Calendar size={16} aria-hidden="true" /> {config.typeLabel}</span>
                        <span className={`flex items-center gap-2 ${t.metaText}`}><MapPin size={16} aria-hidden="true" /> {config.location}</span>
                        <span className={`flex items-center gap-2 ${t.metaText}`}><Users size={16} aria-hidden="true" /> {config.participantsLabel}</span>
                    </motion.div>
                </div>
            </motion.div>

            {/* Departmental Sub Events Grid */}
            <div className="space-y-8">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    className="flex items-center gap-3"
                >
                    <span className={`w-2 h-8 ${t.accentBar} rounded-full`} aria-hidden="true" />
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                        {config.subEventsHeading}
                    </h2>
                </motion.div>

                {subEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {subEvents.map((evt, idx) => (
                            <motion.div
                                key={evt.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 'some' }}
                                transition={{ duration: 0.5, delay: idx * 0.1, ease: "easeOut" }}
                                whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                                className={`p-6 rounded-[2.5rem] border ${t.cardBorder} ${t.cardBg} backdrop-blur-xl space-y-4 flex flex-col justify-between shadow-xl dark:shadow-2xl group ${t.cardHover} transition-colors relative overflow-hidden min-w-0`}
                            >
                                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${t.cardTopGlare} to-transparent pointer-events-none`} aria-hidden="true" />
                                <div className="space-y-4 min-w-0">
                                    <button
                                        type="button"
                                        onClick={() => evt.image && setLightboxState({ images: [evt.image, ...(evt.eventGallery || [])], index: 0 })}
                                        aria-label={`Open ${evt.title} image gallery`}
                                        className="block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer group/img bg-black/20"
                                    >
                                        {evt.image ? (
                                            <Image fill src={evt.image} alt={evt.title} sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No Banner</div>
                                        )}
                                        <span className="absolute inset-0 bg-black/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                            <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-xs font-bold text-white border border-white/20">Expand Image</span>
                                        </span>
                                    </button>
                                    <h3 className="text-xl font-black text-foreground tracking-tight">{evt.title}</h3>
                                    <p className="text-xs text-muted-foreground leading-relaxed">{evt.desc}</p>

                                    <div className="space-y-2 pt-2 border-t border-black/5 dark:border-white/5 text-xs">
                                        <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 font-bold">
                                            <Crown size={14} aria-hidden="true" /> Winner: {evt.winner}
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground font-semibold">
                                            <Trophy size={14} className="text-slate-500 dark:text-slate-400" aria-hidden="true" /> Runner-Up: {evt.runnerUp}
                                        </div>
                                        <div className="text-[11px] text-muted-foreground flex items-center gap-1 pt-1">
                                            <UserCheck size={12} className={t.organizerIcon} aria-hidden="true" /> Organizers: {evt.organizer}
                                        </div>
                                    </div>
                                </div>

                                <Button onClick={() => setSelectedSubEvent(evt)} variant="neon" className="w-full rounded-2xl h-10 min-h-[44px] text-xs font-bold mt-4">
                                    View Event Info &amp; Gallery
                                </Button>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="p-12 text-center rounded-[2.5rem] border border-dashed border-black/10 dark:border-white/10 text-muted-foreground text-xs italic">
                        {config.emptySubEventsMessage}
                    </div>
                )}
            </div>

            {/* Gallery */}
            <div className="space-y-6 pt-6 border-t border-black/10 dark:border-white/10">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    className="flex items-center justify-between gap-2"
                >
                    <h2 className="text-2xl font-bold flex items-center gap-3 text-foreground">
                        <span className={`w-2 h-6 ${t.accentBar} rounded-full`} aria-hidden="true" />
                        {config.galleryHeading}
                    </h2>
                    <span className={`text-xs font-semibold shrink-0 ${t.galleryCount}`}>{gallery.length} Photos</span>
                </motion.div>

                {gallery.length > 0 ? (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ duration: 0.6 }}
                    >
                        <FestGalleryMarquee images={gallery} onImageClick={(idx) => setLightboxState({ images: gallery, index: idx })} />
                    </motion.div>
                ) : (
                    <div className="p-12 text-center rounded-[2.5rem] border border-dashed border-black/10 dark:border-white/10 text-muted-foreground text-xs italic">
                        {config.emptyGalleryMessage}
                    </div>
                )}
            </div>

            {/* Event Detail Modal */}
            <AnimatePresence>
                {selectedSubEvent && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedSubEvent.title}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setSelectedSubEvent(null);
                        }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
                    >
                        <motion.div
                            ref={modalRef}
                            tabIndex={-1}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.3 }}
                            className={`relative w-full max-w-3xl max-h-[90dvh] flex flex-col p-6 md:p-8 rounded-[2.5rem] border ${t.modalBorder} ${t.modalBg} text-foreground dark:text-white shadow-2xl overflow-y-auto space-y-6`}
                        >
                            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
                                <span className={`px-3.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border ${t.modalBadge}`}>
                                    {config.modalBadgeLabel}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setSelectedSubEvent(null)}
                                    aria-label="Close event details"
                                    className="p-2 text-muted-foreground hover:text-foreground rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                                >
                                    <X size={18} aria-hidden="true" />
                                </button>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-black text-foreground dark:text-white">{selectedSubEvent.title}</h2>
                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-medium">{selectedSubEvent.detailedInfo || selectedSubEvent.desc}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs">
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Winner</span>
                                    <span className="text-amber-600 dark:text-amber-400 font-bold text-sm">{selectedSubEvent.winner}</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Runner-Up</span>
                                    <span className="text-foreground dark:text-slate-300 font-semibold text-sm">{selectedSubEvent.runnerUp}</span>
                                </div>
                            </div>

                            {selectedSubEvent.eventGallery && selectedSubEvent.eventGallery.length > 0 && (
                                <div className="space-y-3 pt-2">
                                    <h3 className={`text-xs font-bold uppercase tracking-wider ${t.modalGalleryHeading}`}>Event Snapshot Gallery</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {selectedSubEvent.eventGallery.map((imgUrl, i) => (
                                            <button
                                                type="button"
                                                key={`${imgUrl}-${i}`}
                                                onClick={() => setLightboxState({ images: selectedSubEvent.eventGallery, index: i })}
                                                aria-label={`View snapshot ${i + 1} of ${selectedSubEvent.title}`}
                                                className={`aspect-[16/9] rounded-xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer ${t.modalThumbHover} transition-all`}
                                            >
                                                <Image fill src={imgUrl} alt={`${selectedSubEvent.title} snapshot ${i + 1}`} sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Lightbox */}
            {lightboxState && (
                <ImageLightbox images={lightboxState.images} initialIndex={lightboxState.index} onClose={() => setLightboxState(null)} />
            )}
        </div>
    );
}

