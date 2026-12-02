'use client';

import { use } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Compass, FileText, Wrench, ArrowLeft, Download, ExternalLink, ShieldCheck, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useContent } from '@/context/content-context';
import { DetailLoadingState } from '@/components/ui/detail-loading-state';
import { sanitizeSafeUrl } from '@/lib/utils';
import { toast } from 'sonner';

export function ResourceDetailClient({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { resources, loading, synced } = useContent();

    const resource = (resources || []).find(r => r.id === id);

    if (!resource && (loading || !synced)) {
        return <DetailLoadingState label="Loading resource details..." />;
    }

    if (!resource) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="container mx-auto px-4 pt-40 pb-24 text-center"
            >
                <h1 className="text-2xl font-bold mb-4">Resource Not Found</h1>
                <p className="text-muted-foreground mb-8 text-sm mx-auto">The resource you are looking for does not exist or has been removed.</p>
                <Button variant="neon" asChild className="rounded-2xl">
                    <Link href="/resources">Back to Resources</Link>
                </Button>
            </motion.div>
        );
    }

    const safeLink = sanitizeSafeUrl(resource.link);
    const isExternal = Boolean(safeLink && (safeLink.startsWith('http://') || safeLink.startsWith('https://')));

    const getTypeIcon = (category: string) => {
        const cat = (category || '').toLowerCase();
        if (cat.includes('roadmap')) return <Compass className="w-12 h-12" aria-hidden="true" />;
        if (cat.includes('manual') || cat.includes('paper')) return <BookOpen className="w-12 h-12" aria-hidden="true" />;
        if (cat.includes('tool')) return <Wrench className="w-12 h-12" aria-hidden="true" />;
        return <FileText className="w-12 h-12" aria-hidden="true" />;
    };

    const handleShare = () => {
        if (typeof window !== 'undefined') {
            navigator.clipboard.writeText(window.location.href);
            toast.success('Resource link copied to clipboard!');
        }
    };

    const tags = resource.tags || [];

    return (
        <div className="relative min-h-[100dvh] overflow-x-clip">
            {/* Ambient Spotlight */}
            <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[600px] h-[600px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none -z-10" aria-hidden="true" />

            <div className="container mx-auto px-4 pt-32 pb-24 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Link href="/resources" className="inline-flex items-center gap-2 text-muted-foreground hover:text-amber-500 dark:hover:text-amber-400 transition-colors mb-12 group font-medium py-1">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                        Back to Resource Catalog
                    </Link>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left: Resource Content */}
                    <div className="lg:col-span-2 min-w-0 space-y-12">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="rounded-[3rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl p-8 md:p-12 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden group"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent shadow-xl pointer-events-none" aria-hidden="true" />

                            <div className="flex flex-col sm:flex-row items-start gap-8">
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                    className="w-24 h-24 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600 dark:text-amber-500 shadow-inner shrink-0"
                                >
                                    {getTypeIcon(resource.category)}
                                </motion.div>
                                <div className="space-y-4 flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-400 text-[10px] font-black border border-amber-500/20 uppercase tracking-widest">
                                            {resource.category || 'Resource'}
                                        </span>
                                        {isExternal && (
                                            <span className="text-muted-foreground text-[10px] uppercase font-black tracking-widest flex items-center gap-1">
                                                <ExternalLink size={10} aria-hidden="true" /> External
                                            </span>
                                        )}
                                    </div>
                                    <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-tight text-foreground">
                                        {resource.title}
                                    </h1>
                                    <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
                                        {resource.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        <div className="space-y-10">
                            <motion.section
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                                className="space-y-6"
                            >
                                <div className="flex items-center gap-4">
                                    <h2 className="text-sm font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-3">
                                        <FileText size={18} className="text-amber-600 dark:text-amber-500" aria-hidden="true" /> Technical Details &amp; Info
                                    </h2>
                                    <div className="h-px flex-1 bg-black/10 dark:bg-white/5" aria-hidden="true" />
                                </div>
                                <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium whitespace-pre-wrap max-w-2xl">
                                    {resource.description}
                                </p>
                                {resource.author && (
                                    <p className="text-xs text-amber-700 dark:text-amber-400 font-bold uppercase tracking-wider">
                                        Curated by: {resource.author}
                                    </p>
                                )}
                                {tags.length > 0 && (
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {tags.map(tag => (
                                            <motion.span
                                                key={tag}
                                                whileHover={{ scale: 1.05 }}
                                                className="px-3 py-1 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-semibold text-sky-700 dark:text-sky-300 cursor-default"
                                            >
                                                #{tag}
                                            </motion.span>
                                        ))}
                                    </div>
                                )}
                            </motion.section>

                            {safeLink && (
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                                    className="p-8 rounded-[3rem] bg-white/80 dark:bg-[#0c0919]/80 border border-amber-500/20 flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-amber-500/40 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-all relative overflow-hidden"
                                >
                                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent pointer-events-none" aria-hidden="true" />
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-500 border border-amber-500/20 shrink-0">
                                            <ShieldCheck size={28} aria-hidden="true" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-foreground">Verified Resource Link</h3>
                                            <p className="text-sm text-muted-foreground">Access or download the material directly.</p>
                                        </div>
                                    </div>
                                    <Button className="rounded-2xl h-12 px-8 font-bold gap-2 shadow-lg shadow-amber-500/20 shrink-0 hover:scale-[1.03] transition-all" variant="neon" asChild>
                                        <a href={safeLink} target="_blank" rel="noopener noreferrer">
                                            {isExternal ? <ExternalLink size={18} aria-hidden="true" /> : <Download size={18} aria-hidden="true" />}
                                            {isExternal ? 'Open Link' : 'Download File'}
                                        </a>
                                    </Button>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Right: Quick Actions */}
                    <aside className="space-y-6 min-w-0">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
                            className="rounded-[3rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl p-8 md:p-10 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] sticky top-32 overflow-hidden group"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent shadow-[0_0_15px_rgba(245,158,11,0.5)] pointer-events-none" aria-hidden="true" />
                            <div className="space-y-8 text-center">
                                <div className="space-y-2">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Ready to start?</p>
                                    <p className="text-sm text-muted-foreground leading-relaxed">Access the primary source or tool directly from our catalog.</p>
                                </div>

                                <div className="pt-8 border-t border-black/10 dark:border-white/5 space-y-4">
                                    {safeLink ? (
                                        <Button className="w-full rounded-2xl h-14 text-lg font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all" variant="neon" asChild>
                                            <a href={safeLink} target="_blank" rel="noopener noreferrer">
                                                {isExternal ? 'Visit Source' : 'Access File'} <ExternalLink size={18} className="ml-2 opacity-60" aria-hidden="true" />
                                            </a>
                                        </Button>
                                    ) : (
                                        <Button className="w-full rounded-2xl h-14 text-lg font-bold opacity-50 cursor-not-allowed" variant="secondary" disabled>
                                            Source Under Review
                                        </Button>
                                    )}

                                    <div className="flex gap-3">
                                        <Button onClick={handleShare} variant="outline" className="w-full rounded-2xl h-11 min-h-[44px] border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-foreground gap-2 font-bold tracking-tight">
                                            <Share2 size={16} aria-hidden="true" /> Share Link
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
