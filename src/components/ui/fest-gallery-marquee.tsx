'use client';

import React from 'react';
import Image from 'next/image';

interface FestGalleryMarqueeProps {
    images: string[];
    onImageClick?: (index: number) => void;
}

export function FestGalleryMarquee({ images, onImageClick }: FestGalleryMarqueeProps) {
    if (!images || images.length === 0) return null;

    // Triple the array for seamless infinite looping animation
    const loopedImages = [...images, ...images, ...images];

    return (
        <div className="relative w-full overflow-hidden py-4 rounded-3xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 backdrop-blur-xl group">
            {/* Gradient Fades on Left & Right Edges */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-background via-background/60 to-transparent z-10 pointer-events-none" aria-hidden="true" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-background via-background/60 to-transparent z-10 pointer-events-none" aria-hidden="true" />

            {/* Scrolling Track */}
            <div className="flex gap-6 w-max animate-marquee group-focus-within:[animation-play-state:paused]">
                {loopedImages.map((src, idx) => {
                    const originalIndex = idx % images.length;
                    const copyPass = Math.floor(idx / images.length);
                    return (
                        <button
                            key={`${src}-${copyPass}-${originalIndex}`}
                            type="button"
                            onClick={() => onImageClick && onImageClick(originalIndex)}
                            aria-label={`Open fest gallery photo ${originalIndex + 1} in lightbox`}
                            className="w-64 sm:w-80 h-44 sm:h-52 rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 relative shrink-0 transition-transform duration-300 hover:scale-105 hover:border-primary/50 shadow-2xl group/item cursor-pointer"
                        >
                            <Image
                                fill
                                src={src}
                                alt={`Fest gallery photo ${originalIndex + 1}`}
                                sizes="(max-width: 640px) 256px, 320px"
                                className="w-full h-full object-cover group-hover/item:brightness-110 transition-all duration-300"
                            />
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
