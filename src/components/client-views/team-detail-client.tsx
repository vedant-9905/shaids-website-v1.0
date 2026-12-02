'use client';
import Image from 'next/image';
import { use } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, ArrowLeft, User, Sparkles, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useContent } from '@/context/content-context';
import { DetailLoadingState } from '@/components/ui/detail-loading-state';
import { sanitizeSafeUrl } from '@/lib/utils';

export function TeamDetailClient({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { team, loading, synced } = useContent();

    const member = (team || []).find(m => m.id === id);

    if (!member && (loading || !synced)) {
        return <DetailLoadingState label="Loading team profile..." />;
    }

    if (!member) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="container mx-auto px-4 pt-40 pb-24 text-center"
            >
                <h1 className="text-2xl font-bold mb-3">Team Member Not Found</h1>
                <p className="text-muted-foreground text-sm mb-6 mx-auto">The profile you are looking for does not exist or has been updated.</p>
                <Button variant="neon" asChild className="rounded-2xl">
                    <Link href="/team">Back to Team</Link>
                </Button>
            </motion.div>
        );
    }

    const safeGithub = sanitizeSafeUrl(member.github);
    const safeLinkedin = sanitizeSafeUrl(member.linkedin);
    const safeInstagram = sanitizeSafeUrl(member.instagram);
    const hasContacts = Boolean(safeGithub || safeLinkedin || safeInstagram || member.email);
    const skills = member.skills || [];
    const achievements = member.achievements || [];

    return (
        <div className="relative min-h-[100dvh] overflow-x-clip">
            {/* Ambient Spotlight */}
            <div className="absolute top-1/4 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10" aria-hidden="true" />

            <div className="container mx-auto px-4 pt-32 pb-24 max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Link href="/team" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-sky-500 dark:hover:text-sky-400 transition-colors mb-8 group font-medium py-1">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                        Back to Team
                    </Link>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8 items-start">
                    {/* Left Column: Avatar Card & Social Icons */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="md:col-span-1 min-w-0 p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] text-center space-y-4 relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent pointer-events-none" aria-hidden="true" />

                        <div className="relative w-40 h-40 mx-auto rounded-full border-2 border-sky-400/20 overflow-hidden bg-black/5 dark:bg-white/5 flex items-center justify-center shadow-md group">
                            {member.image_url ? (
                                <Image fill priority src={member.image_url} alt={member.name} sizes="160px" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                            ) : (
                                <span className="text-5xl opacity-40" aria-hidden="true">👤</span>
                            )}
                        </div>

                        <div>
                            <h1 className="text-xl font-bold tracking-tight text-foreground">{member.name}</h1>
                            <p className="text-sky-600 dark:text-sky-400 font-semibold text-xs uppercase tracking-wider mt-1">{member.role}</p>
                        </div>

                        {hasContacts && (
                            <div className="flex justify-center items-center gap-2 pt-4 border-t border-black/10 dark:border-white/10">
                                {safeGithub && (
                                    <motion.a
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={safeGithub}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.name} on GitHub`}
                                        className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    >
                                        <Github size={18} aria-hidden="true" />
                                    </motion.a>
                                )}
                                {safeLinkedin && (
                                    <motion.a
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={safeLinkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.name} on LinkedIn`}
                                        className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    >
                                        <Linkedin size={18} aria-hidden="true" />
                                    </motion.a>
                                )}
                                {safeInstagram && (
                                    <motion.a
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={safeInstagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${member.name} on Instagram`}
                                        className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    >
                                        <Instagram size={18} aria-hidden="true" />
                                    </motion.a>
                                )}
                                {member.email && (
                                    <motion.a
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        href={`mailto:${member.email}`}
                                        aria-label={`Email ${member.name}`}
                                        className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    >
                                        <Mail size={18} aria-hidden="true" />
                                    </motion.a>
                                )}
                            </div>
                        )}
                    </motion.div>

                    {/* Right Column: Clean Bio & Detailed Sections */}
                    <div className="md:col-span-2 min-w-0 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                            className="p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-3 relative overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent pointer-events-none" aria-hidden="true" />
                            <h2 className="text-sm font-bold text-foreground flex items-center gap-2 uppercase tracking-wider">
                                <User size={16} className="text-sky-600 dark:text-sky-400" aria-hidden="true" /> Overview
                            </h2>
                            <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                                {member.bio || `Core student council member at SHAIDS.`}
                            </p>
                        </motion.div>

                        {skills.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                                className="p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-3 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                                <h2 className="text-sm font-bold text-foreground flex items-center gap-2 uppercase tracking-wider">
                                    <Sparkles size={16} className="text-sky-600 dark:text-sky-400" aria-hidden="true" /> Skills &amp; Technical Focus
                                </h2>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill: string) => (
                                        <motion.span
                                            key={skill}
                                            whileHover={{ scale: 1.05 }}
                                            className="px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs font-semibold text-sky-700 dark:text-sky-300 inline-block cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {achievements.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                                className="p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] space-y-3 relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                                <h2 className="text-sm font-bold text-foreground flex items-center gap-2 uppercase tracking-wider">
                                    <Award size={16} className="text-sky-600 dark:text-sky-400" aria-hidden="true" /> Interests &amp; Achievements
                                </h2>
                                <ul className="space-y-2 text-xs text-muted-foreground">
                                    {achievements.map((ach: string) => (
                                        <li key={ach} className="flex items-start gap-2.5">
                                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 shrink-0" aria-hidden="true" />
                                            <span>{ach}</span>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
