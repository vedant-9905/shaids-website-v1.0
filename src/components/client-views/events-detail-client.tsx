'use client';

import Image from 'next/image';
import { useState, use } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, MapPin, Share2, Download, ExternalLink, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useContent } from '@/context/content-context';
import { DetailLoadingState } from '@/components/ui/detail-loading-state';
import { formatDisplayDate, sanitizeSafeUrl } from '@/lib/utils';

const ShareModal = dynamic(
    () => import('@/components/ui/share-modal').then(mod => mod.ShareModal),
    { ssr: false }
);

export function EventsDetailClient({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { events, loading, synced } = useContent();
    const [shareOpen, setShareOpen] = useState(false);
    const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

    const event = (events || []).find(e => e.id === id);

    if (!event && (loading || !synced)) {
        return <DetailLoadingState label="Loading event details..." />;
    }

    if (!event) {
        return (
            <div className="container mx-auto px-4 pt-40 pb-24 text-center">
                <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
                <p className="text-muted-foreground mb-8 text-sm mx-auto">The event you are looking for does not exist or has been removed.</p>
                <Button variant="neon" asChild className="rounded-2xl">
                    <Link href="/events">Back to Events</Link>
                </Button>
            </div>
        );
    }

    const formattedDate = formatDisplayDate(event.date, event.end_date, 'MMMM d, yyyy');
    const safeBrochureUrl = sanitizeSafeUrl(event.brochure_url);
    const safeRegistrationUrl = sanitizeSafeUrl(event.registration_url);
    const galleryImages = event.gallery_images || [];
    const safeGalleryIndex = Math.min(activeGalleryIndex, Math.max(0, galleryImages.length - 1));

    return (
        <div className="relative container mx-auto px-4 pt-32 pb-24 max-w-5xl overflow-x-clip">
            {/* Ambient Background Glow */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/15 rounded-full blur-[140px] pointer-events-none -z-10" aria-hidden="true" />

            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Link href="/events" className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors mb-8 group font-medium py-1">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                    Back to Events
                </Link>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-8 md:gap-10">
                {/* Left: Content */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="lg:col-span-2 space-y-8 min-w-0"
                >
                    <div className="rounded-[2.5rem] overflow-hidden border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative aspect-[16/9] group">
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-10 pointer-events-none" aria-hidden="true" />
                        {event.image_url ? (
                            <Image fill priority src={event.image_url} alt={event.title} sizes="(max-width: 1024px) 100vw, 66vw" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30" />
                                <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                                    <span className="text-8xl opacity-20 filter grayscale">📅</span>
                                </div>
                            </>
                        )}
                        <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
                            <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-violet-300 text-xs font-black uppercase tracking-wider border border-white/10 shadow-lg">
                                {event.type || 'Event'}
                            </span>
                            {event.category && (
                                <span className="px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-cyan-300 text-xs font-black uppercase tracking-wider border border-white/10 shadow-lg">
                                    {event.category}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight text-foreground">
                            {event.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-4 text-xs md:text-sm text-muted-foreground pt-1">
                            <span className="flex items-center gap-1.5 text-foreground font-medium">
                                <Calendar size={15} className="text-primary shrink-0" aria-hidden="true" /> {formattedDate}
                            </span>
                            {event.time && (
                                <span className="flex items-center gap-1.5 text-foreground font-medium">
                                    <Clock size={15} className="text-secondary shrink-0" aria-hidden="true" /> {event.time}
                                </span>
                            )}
                            <span className="flex items-center gap-1.5 text-foreground font-medium">
                                <MapPin size={15} className="text-pink-500 shrink-0" aria-hidden="true" /> {event.location}
                            </span>
                        </div>
                    </div>

                    {/* About the Event */}
                    <div className="p-8 rounded-[2.5rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-6">
                        <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                            <span className="w-2 h-6 bg-primary rounded-full" aria-hidden="true" />
                            About the Event
                        </h2>
                        <div className="text-muted-foreground text-sm md:text-base leading-relaxed whitespace-pre-wrap font-normal">
                            {event.long_description || event.description}
                        </div>

                        {event.organizer && (
                            <div className="pt-4 border-t border-black/5 dark:border-white/5 flex items-center gap-2 text-xs text-muted-foreground">
                                <span className="font-bold text-foreground">Organized by:</span> {event.organizer}
                            </div>
                        )}
                    </div>

                    {/* Brochure Section */}
                    {safeBrochureUrl && (
                        <div className="p-6 rounded-[2rem] border border-cyan-500/20 bg-cyan-500/5 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 flex items-center justify-center shrink-0">
                                    <Download size={22} aria-hidden="true" />
                                </div>
                                <div>
                                    <h2 className="text-sm font-bold text-foreground">Event Brochure</h2>
                                    <p className="text-xs text-muted-foreground">Download the official event flyer and guidelines</p>
                                </div>
                            </div>
                            <Button variant="outline" asChild className="rounded-2xl border-cyan-500/30 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10 text-xs min-h-[44px]">
                                <a href={safeBrochureUrl} target="_blank" rel="noopener noreferrer">
                                    Download Brochure
                                </a>
                            </Button>
                        </div>
                    )}

                    {/* Event Photo Gallery */}
                    {galleryImages.length > 0 && (
                        <div className="space-y-4">
                            <h2 className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                                <span className="w-2 h-6 bg-secondary rounded-full" aria-hidden="true" />
                                Event Snapshot Gallery
                            </h2>
                            <div className="rounded-[2.5rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 p-4 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-4">
                                <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden relative border border-black/10 dark:border-white/10">
                                    <Image fill src={galleryImages[safeGalleryIndex]} alt={`${event.title} snapshot ${safeGalleryIndex + 1}`} sizes="(max-width: 1024px) 100vw, 66vw" className="w-full h-full object-cover transition-all duration-500" />
                                </div>
                                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                                    {galleryImages.map((img, idx) => (
                                        <button
                                            type="button"
                                            key={`${img}-${idx}`}
                                            onClick={() => setActiveGalleryIndex(idx)}
                                            aria-label={`View event photo ${idx + 1}`}
                                            aria-current={safeGalleryIndex === idx ? 'true' : undefined}
                                            className={`relative w-20 h-14 rounded-xl overflow-hidden border shrink-0 transition-all cursor-pointer ${
                                                safeGalleryIndex === idx ? 'border-primary ring-2 ring-primary/50 scale-105' : 'border-black/10 dark:border-white/10 opacity-60 hover:opacity-100'
                                            }`}
                                        >
                                            <Image fill src={img} alt={`Thumbnail ${idx + 1}`} sizes="80px" className="w-full h-full object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </motion.div>

                {/* Right: Registration Sidebar */}
                <motion.div
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                    className="space-y-6 min-w-0"
                >
                    <div className="p-8 rounded-[2.5rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-6 sticky top-32">
                        <div className="space-y-2">
                            <span className="px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 text-muted-foreground text-[10px] font-black uppercase tracking-wider border border-black/10 dark:border-white/10">
                                Registration Status
                            </span>
                            <h2 className="text-xl font-bold text-foreground">
                                {event.is_past ? 'Event Concluded' : (event.has_registration ? 'Open for Registrations' : 'Open Entry')}
                            </h2>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                {event.is_past
                                    ? 'This event has concluded. Stay tuned for future editions.'
                                    : (event.has_registration
                                        ? 'Limited slots available. Secure your spot now to confirm participation.'
                                        : 'Free admission for all ACPCE students. No pre-registration required.')
                                }
                            </p>
                        </div>

                        {!event.is_past && event.has_registration && (
                            safeRegistrationUrl ? (
                                <Button className="w-full h-12 rounded-2xl text-xs font-black uppercase tracking-wider gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all" variant="neon" asChild>
                                    <a href={safeRegistrationUrl} target="_blank" rel="noopener noreferrer">
                                        Register Online <ExternalLink size={14} aria-hidden="true" />
                                    </a>
                                </Button>
                            ) : (
                                <Button className="w-full h-12 rounded-2xl text-xs font-black uppercase tracking-wider" variant="neon" disabled>
                                    Registration Link Opening Soon
                                </Button>
                            )
                        )}

                        <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-3">
                            <Button onClick={() => setShareOpen(true)} variant="outline" className="w-full h-11 min-h-[44px] rounded-2xl text-xs font-bold gap-2 border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-foreground">
                                <Share2 size={14} aria-hidden="true" /> Share Event Details
                            </Button>
                        </div>

                        <div className="pt-2 flex items-center gap-2 text-[11px] text-muted-foreground">
                            <ShieldCheck size={14} className="text-emerald-600 dark:text-emerald-500 shrink-0" aria-hidden="true" /> Official Departmental Activity
                        </div>
                    </div>
                </motion.div>
            </div>

            <ShareModal isOpen={shareOpen} onClose={() => setShareOpen(false)} title={event.title} description={event.description} />
        </div>
    );
}
