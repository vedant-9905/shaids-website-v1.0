'use client';

import Image from 'next/image';
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Trophy, MapPin, Calendar, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useContent, HighlightItem } from '@/context/content-context';
import { formatDisplayDate } from '@/lib/utils';
import { useDialogBehavior } from '@/lib/use-dialog';

const ImageLightbox = dynamic(
    () => import('@/components/ui/image-lightbox').then(mod => mod.ImageLightbox),
    { ssr: false }
);

export function HighlightsClient() {
    const { highlights } = useContent();
    const filteredHighlights = highlights || [];

    const [selectedHighlight, setSelectedHighlight] = useState<HighlightItem | null>(null);
    const [lightboxState, setLightboxState] = useState<{ images: string[]; index: number } | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useDialogBehavior(
        Boolean(selectedHighlight),
        () => setSelectedHighlight(null),
        modalRef
    );

    return (
        <div className="relative space-y-10 overflow-x-clip">
            {/* Ambient Purple Glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary/15 rounded-full blur-[140px] pointer-events-none -z-10" aria-hidden="true" />

            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Link href="/about/achievements" className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors group font-medium py-1">
                    <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                    Back to Achievements
                </Link>
            </motion.div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3">
                    <motion.span
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-block px-3.5 py-1 rounded-full bg-primary/20 text-primary text-xs font-black border border-primary/30 uppercase tracking-[0.2em]"
                    >
                        Department Accolades
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-foreground tracking-tight leading-tight"
                    >
                        National &amp; Intercollegiate <span className="text-gradient">Highlights</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl text-sm"
                    >
                        Celebrating national hackathon victories, intercollegiate technical trophies, and high-impact research publications.
                    </motion.p>
                </div>
            </div>

            {/* Highlights Cards Grid */}
            {filteredHighlights.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredHighlights.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                            className="p-6 rounded-[2.5rem] border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#07070b]/90 backdrop-blur-xl space-y-4 flex flex-col justify-between shadow-xl dark:shadow-2xl group hover:border-primary/40 hover:shadow-[0_0_35px_rgba(168,85,247,0.2)] transition-colors relative overflow-hidden min-w-0"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent pointer-events-none" aria-hidden="true" />
                            <div className="space-y-4 min-w-0">
                                <button
                                    type="button"
                                    onClick={() => item.image && setLightboxState({ images: [item.image, ...(item.gallery || [])], index: 0 })}
                                    aria-label={`Open ${item.title} image gallery`}
                                    className="block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer group/img bg-black/20"
                                >
                                    {item.image ? (
                                        <Image fill src={item.image} alt={item.title} sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <span className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No Banner</span>
                                    )}
                                    <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/80 backdrop-blur-md text-[10px] font-black uppercase tracking-wider border text-violet-300 border-primary/30">
                                        {item.category}
                                    </span>
                                </button>

                                {item.achievement && (
                                    <div className="px-3.5 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-xs font-bold flex items-center gap-2">
                                        <Trophy size={15} className="text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
                                        <span className="font-black uppercase tracking-wider text-[11px]">{item.achievement}</span>
                                    </div>
                                )}

                                <h2 className="text-xl font-black text-foreground tracking-tight leading-snug">{item.title}</h2>
                                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{item.description}</p>
                            </div>

                            <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-3">
                                <div className="text-[11px] text-muted-foreground space-y-1">
                                    <div><span className="font-bold text-foreground">Team: </span>{item.team}</div>
                                    <div className="flex flex-wrap items-center gap-3 pt-1 text-[10px]">
                                        <span className="flex items-center gap-1"><MapPin size={10} className="text-primary" aria-hidden="true" /> {item.location}</span>
                                        <span className="flex items-center gap-1"><Calendar size={10} className="text-primary" aria-hidden="true" /> {formatDisplayDate(item.date)}</span>
                                    </div>
                                </div>
                                <Button onClick={() => setSelectedHighlight(item)} variant="neon" className="w-full rounded-2xl h-10 min-h-[44px] text-xs font-bold gap-2">
                                    <Sparkles size={14} aria-hidden="true" /> View Full Details &amp; Gallery
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="p-16 text-center rounded-[2.5rem] border border-dashed border-primary/20 text-muted-foreground text-sm italic">
                    Departmental accolades and competition highlights are currently being updated.
                </div>
            )}

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedHighlight && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedHighlight.title}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setSelectedHighlight(null);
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
                            className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col p-6 md:p-8 rounded-[2.5rem] border border-primary/30 bg-white dark:bg-[#0a0a0f] text-foreground dark:text-white shadow-2xl overflow-y-auto space-y-6"
                        >
                            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4 gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-3.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border bg-primary/20 text-primary border-primary/30">
                                        {selectedHighlight.category}
                                    </span>
                                    {selectedHighlight.achievement && (
                                        <span className="px-3.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider border bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30 flex items-center gap-1">
                                            <span aria-hidden="true">🏆</span> {selectedHighlight.achievement}
                                        </span>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedHighlight(null)}
                                    aria-label="Close highlight details"
                                    className="p-2 text-muted-foreground hover:text-foreground rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
                                >
                                    <X size={18} aria-hidden="true" />
                                </button>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-black text-foreground dark:text-white">{selectedHighlight.title}</h2>
                            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-medium">{selectedHighlight.description}</p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs">
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Award / Placement</span>
                                    <span className="text-amber-600 dark:text-amber-400 font-bold text-sm">{selectedHighlight.achievement || 'Recognition'}</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Team / Contributors</span>
                                    <span className="text-foreground dark:text-white font-semibold text-sm">{selectedHighlight.team}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 text-xs text-muted-foreground pt-1">
                                <span className="flex items-center gap-1.5"><MapPin size={14} className="text-primary" aria-hidden="true" /> {selectedHighlight.location}</span>
                                <span className="flex items-center gap-1.5"><Calendar size={14} className="text-primary" aria-hidden="true" /> {formatDisplayDate(selectedHighlight.date)}</span>
                            </div>

                            {selectedHighlight.gallery && selectedHighlight.gallery.length > 0 && (
                                <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-primary">Accolade Snapshots</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {selectedHighlight.gallery.map((imgUrl, i) => (
                                            <button
                                                type="button"
                                                key={`${imgUrl}-${i}`}
                                                onClick={() => setLightboxState({ images: selectedHighlight.gallery, index: i })}
                                                aria-label={`View snapshot ${i + 1} of ${selectedHighlight.title}`}
                                                className="aspect-[16/9] rounded-xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer hover:border-primary/50 transition-all"
                                            >
                                                <Image fill src={imgUrl} alt={`${selectedHighlight.title} snapshot ${i + 1}`} sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover" />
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
