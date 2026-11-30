// Event Card Component
'use client';

import { motion } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn, sanitizeSafeUrl } from '@/lib/utils';
import Link from 'next/link';
import Image from 'next/image';

interface EventProps {
    id: string;
    title: string;
    date: string;
    location: string;
    description: string;
    image_url?: string;
    isPast?: boolean;
    has_registration?: boolean;
    registration_url?: string;
    type?: string;
}

export function EventCard({
    id, title, date, location, description, image_url, isPast = false, has_registration = true, registration_url, type = 'Event'
}: EventProps) {
    const safeRegUrl = sanitizeSafeUrl(registration_url);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            className={cn(
                "flex flex-col rounded-[2.5rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/80 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden transition-all duration-300 hover:border-black/20 dark:hover:border-white/30 min-w-0",
                !isPast && "hover:shadow-xl dark:hover:shadow-[0_0_35px_rgba(217,70,239,0.25)] hover:border-fuchsia-500/40"
            )}
        >
            {/* Top glare */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent z-10 pointer-events-none" aria-hidden="true" />

            <div className="h-48 bg-muted relative overflow-hidden group">
                <Link href={`/events/${id}`} className="absolute inset-0 z-20" aria-label={`View details for ${title}`} />
                {image_url ? (
                    <Image src={image_url} alt={title} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" quality={75} className="object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <>
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                            <span className="text-4xl">📅</span>
                        </div>
                    </>
                )}
                <div className="absolute top-3 left-4 z-20 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider border border-white/20">
                        {type}
                    </span>
                </div>
            </div>

            <div className="p-6 flex-1 flex flex-col min-w-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground mb-3 min-w-0">
                    <div className="flex items-center gap-1 min-w-0">
                        <Calendar size={14} className="text-primary shrink-0" aria-hidden="true" />
                        <span className="truncate">{date}</span>
                    </div>
                    <div className="flex items-center gap-1 min-w-0">
                        <MapPin size={14} className="text-secondary shrink-0" aria-hidden="true" />
                        <span className="truncate max-w-[140px]">{location}</span>
                    </div>
                </div>

                <Link href={`/events/${id}`} className="block group">
                    <h3 className="text-xl font-bold mb-2 text-foreground transition-colors line-clamp-1">{title}</h3>
                </Link>
                <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-2">{description}</p>

                <div className={cn("grid gap-3 mt-auto", has_registration && !isPast ? "grid-cols-2" : "grid-cols-1")}>
                    <Button asChild variant="outline" className="w-full rounded-2xl text-xs h-10 min-h-[44px] border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-foreground font-bold transition-all">
                        <Link href={`/events/${id}`}>
                            Details
                        </Link>
                    </Button>

                    {has_registration && !isPast && (
                        safeRegUrl ? (
                            <Button className="w-full group rounded-2xl text-xs h-10 min-h-[44px]" variant="neon" asChild>
                                <a href={safeRegUrl} target="_blank" rel="noopener noreferrer">
                                    Register
                                    <ExternalLink className="ml-1 w-3 h-3" aria-hidden="true" />
                                </a>
                            </Button>
                        ) : (
                            <Button asChild className="w-full group rounded-2xl text-xs h-10 min-h-[44px]" variant="neon">
                                <Link href={`/events/${id}`}>
                                    Register
                                    <ArrowRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                </Link>
                            </Button>
                        )
                    )}
                </div>
            </div>
        </motion.div>
    );
}
