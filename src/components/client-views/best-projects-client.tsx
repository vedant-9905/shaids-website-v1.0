'use client';

import Image from 'next/image';
import React, { useState, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Sparkles, ExternalLink, Github, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useContent, ProjectItem } from '@/context/content-context';
import { sanitizeSafeUrl } from '@/lib/utils';
import { useDialogBehavior } from '@/lib/use-dialog';

const ImageLightbox = dynamic(
    () => import('@/components/ui/image-lightbox').then(mod => mod.ImageLightbox),
    { ssr: false }
);

export function BestProjectsClient() {
    const { projects } = useContent();
    const filteredProjects = projects || [];

    const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
    const [lightboxState, setLightboxState] = useState<{ images: string[]; index: number } | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useDialogBehavior(
        Boolean(selectedProject),
        () => setSelectedProject(null),
        modalRef
    );

    const safeGithub = sanitizeSafeUrl(selectedProject?.github);
    const safeDemo = sanitizeSafeUrl(selectedProject?.demo);

    return (
        <div className="relative space-y-10 overflow-x-clip">
            {/* Ambient Background Glow */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" aria-hidden="true" />

            <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Link href="/about/achievements" className="inline-flex items-center gap-2 text-xs md:text-sm text-muted-foreground hover:text-cyan-500 transition-colors group font-medium py-1">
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
                        className="inline-block px-3.5 py-1 rounded-full bg-cyan-500/20 text-cyan-700 dark:text-cyan-300 text-xs font-black border border-cyan-500/30 uppercase tracking-[0.2em]"
                    >
                        Capstone &amp; Innovation Showcase
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-black text-foreground tracking-tight leading-tight"
                    >
                        Best Capstone <span className="text-gradient">Projects</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-muted-foreground max-w-2xl text-sm"
                    >
                        Showcasing outstanding final-year capstones, research prototypes, and award-winning student innovations.
                    </motion.p>
                </div>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((proj, idx) => (
                        <motion.div
                            key={proj.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ duration: 0.5, delay: idx * 0.08, ease: "easeOut" }}
                            whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                            className="p-6 rounded-[2.5rem] border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#07070b]/90 backdrop-blur-xl space-y-4 flex flex-col justify-between shadow-xl dark:shadow-2xl group hover:border-cyan-500/40 hover:shadow-[0_0_35px_rgba(6,182,212,0.2)] transition-colors relative overflow-hidden min-w-0"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                            <div className="space-y-4 min-w-0">
                                <button
                                    type="button"
                                    onClick={() => proj.image && setLightboxState({ images: [proj.image, ...(proj.gallery || [])], index: 0 })}
                                    aria-label={`Open ${proj.title} image gallery`}
                                    className="block w-full aspect-[16/9] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer group/img bg-black/20"
                                >
                                    {proj.image ? (
                                        <Image fill src={proj.image} alt={proj.title} sizes="(max-width: 768px) 100vw, 33vw" className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <span className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">No Preview</span>
                                    )}
                                    <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-black/80 backdrop-blur-md text-[10px] font-black text-cyan-400 border border-cyan-500/30 uppercase tracking-wider">
                                        {proj.category}
                                    </span>
                                </button>

                                <h2 className="text-xl font-black text-foreground tracking-tight leading-snug">{proj.title}</h2>
                                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{proj.abstract}</p>

                                {(proj.techStack || []).length > 0 && (
                                    <div className="flex flex-wrap gap-1.5 pt-2">
                                        {(proj.techStack || []).map((tech) => (
                                            <span key={tech} className="px-2.5 py-1 rounded-lg bg-black/5 dark:bg-white/5 text-[10px] font-bold text-muted-foreground border border-black/10 dark:border-white/10">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-3">
                                {(proj.team || []).length > 0 && (
                                    <div className="text-[11px] text-muted-foreground">
                                        <span className="font-bold text-foreground">Team: </span>{(proj.team || []).join(', ')}
                                    </div>
                                )}
                                <Button onClick={() => setSelectedProject(proj)} variant="neon" className="w-full rounded-2xl h-10 min-h-[44px] text-xs font-bold gap-2">
                                    <Sparkles size={14} aria-hidden="true" /> View Full Details &amp; Gallery
                                </Button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <div className="p-16 text-center rounded-[2.5rem] border border-dashed border-cyan-500/20 text-muted-foreground text-sm italic">
                    Capstone project showcase records are currently being updated.
                </div>
            )}

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedProject.title}
                        onClick={(e) => {
                            if (e.target === e.currentTarget) setSelectedProject(null);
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
                            className="relative w-full max-w-3xl max-h-[90dvh] flex flex-col p-6 md:p-8 rounded-[2.5rem] border border-cyan-500/30 bg-white dark:bg-[#0a0a0f] text-foreground dark:text-white shadow-2xl overflow-y-auto space-y-6"
                        >
                            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-4">
                                <span className="px-3.5 py-1 rounded-xl bg-cyan-500/10 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-[10px] font-black uppercase tracking-wider border border-cyan-500/30">
                                    {selectedProject.category}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(null)}
                                    aria-label="Close project details"
                                    className="p-2 text-muted-foreground hover:text-foreground rounded-xl hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
                                >
                                    <X size={18} aria-hidden="true" />
                                </button>
                            </div>

                            <h2 className="text-2xl md:text-3xl font-black text-foreground dark:text-white">{selectedProject.title}</h2>

                            <div className="space-y-2">
                                <h3 className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">Project Abstract</h3>
                                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-medium">{selectedProject.abstract}</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs">
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Team Members</span>
                                    <span className="text-foreground dark:text-white font-semibold">{(selectedProject.team || []).join(', ') || 'SHAIDS Students'}</span>
                                </div>
                                <div>
                                    <span className="text-[10px] text-muted-foreground uppercase font-black tracking-wider block">Faculty Advisor</span>
                                    <span className="text-cyan-700 dark:text-cyan-400 font-semibold">{selectedProject.advisor}</span>
                                </div>
                            </div>

                            {(selectedProject.techStack || []).length > 0 && (
                                <div className="space-y-2">
                                    <h3 className="text-xs font-bold uppercase text-cyan-700 dark:text-cyan-400 tracking-wider">Technologies Used</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {(selectedProject.techStack || []).map((tech) => (
                                            <span key={tech} className="px-3 py-1 rounded-xl bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20 text-xs font-bold">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {(safeGithub || safeDemo) && (
                                <div className="flex flex-wrap gap-4 pt-2">
                                    {safeGithub && (
                                        <Button variant="outline" asChild className="rounded-2xl gap-2 text-xs min-h-[44px] border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-foreground hover:bg-black/10 dark:hover:bg-white/10">
                                            <a href={safeGithub} target="_blank" rel="noopener noreferrer">
                                                <Github size={14} aria-hidden="true" /> Repository
                                            </a>
                                        </Button>
                                    )}
                                    {safeDemo && (
                                        <Button variant="neon" asChild className="rounded-2xl gap-2 text-xs min-h-[44px]">
                                            <a href={safeDemo} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink size={14} aria-hidden="true" /> Live Demo
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            )}

                            {selectedProject.gallery && selectedProject.gallery.length > 0 && (
                                <div className="space-y-3 pt-2 border-t border-black/10 dark:border-white/10">
                                    <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">Project Snapshots</h3>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                        {selectedProject.gallery.map((imgUrl, i) => (
                                            <button
                                                type="button"
                                                key={`${imgUrl}-${i}`}
                                                onClick={() => setLightboxState({ images: selectedProject.gallery, index: i })}
                                                aria-label={`View snapshot ${i + 1} for ${selectedProject.title}`}
                                                className="aspect-[16/9] rounded-xl overflow-hidden border border-black/10 dark:border-white/10 relative cursor-pointer hover:border-cyan-400/50 transition-all"
                                            >
                                                <Image fill src={imgUrl} alt={`${selectedProject.title} snapshot ${i + 1}`} sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover" />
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
