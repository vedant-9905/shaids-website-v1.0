'use client';

import Image from 'next/image';
import { use } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, ArrowLeft, GraduationCap, UserCircle, Briefcase, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useContent } from '@/context/content-context';
import { DetailLoadingState } from '@/components/ui/detail-loading-state';
import { sanitizeSafeUrl } from '@/lib/utils';

export function TeamIndividualClient({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { team, loading, synced } = useContent();

    const member = (team || []).find(m => m.id === id);

    if (!member && (loading || !synced)) {
        return <DetailLoadingState label="Loading student profile..." />;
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

            <div className="container mx-auto px-4 pt-32 pb-24 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <Link href="/team" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-12 group font-medium py-1">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                        Back to Team Core
                    </Link>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Left: Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="lg:col-span-1 min-w-0 space-y-6"
                    >
                        <div className="rounded-[3rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl p-10 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden group text-center">
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent shadow-[0_0_15px_rgba(56,189,248,0.5)] pointer-events-none" aria-hidden="true" />

                            <div className="relative w-44 h-44 mx-auto mb-6">
                                <div className="absolute inset-0 bg-sky-400/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" aria-hidden="true" />
                                <div className="relative w-full h-full rounded-full border-2 border-sky-400/20 overflow-hidden shadow-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center">
                                    {member.image_url ? (
                                        <Image fill priority src={member.image_url} alt={member.name} sizes="176px" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-5xl opacity-40" aria-hidden="true">👤</div>
                                    )}
                                </div>
                            </div>

                            <h1 className="text-2xl font-bold tracking-tight mb-1 text-foreground">{member.name}</h1>
                            <p className="text-sky-600 dark:text-sky-400 font-bold uppercase text-xs tracking-wider mb-6">{member.role}</p>

                            {hasContacts && (
                                <div className="flex justify-center gap-2 pt-6 border-t border-black/10 dark:border-white/10">
                                    {safeGithub && (
                                        <motion.a
                                            whileHover={{ scale: 1.15, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            href={safeGithub}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${member.name} on GitHub`}
                                            className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
                                            className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
                                            className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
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
                                            className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-sky-400/10 text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                                        >
                                            <Mail size={18} aria-hidden="true" />
                                        </motion.a>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Right: Bio & Content */}
                    <div className="lg:col-span-2 min-w-0 space-y-8">
                        <motion.section
                            initial={{ opacity: 0, y: 25 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                            className="space-y-4"
                        >
                            <div className="flex items-center gap-4">
                                <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                                    <UserCircle size={16} className="text-sky-600 dark:text-sky-400" aria-hidden="true" /> Student Profile Overview
                                </h2>
                                <div className="h-px flex-1 bg-black/10 dark:bg-white/5" aria-hidden="true" />
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed font-medium whitespace-pre-wrap">
                                {member.bio || `Core student council member at SHAIDS.`}
                            </p>
                        </motion.section>

                        <div className="grid md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                className="p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden min-w-0"
                            >
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                                <h3 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2 mb-4">
                                    <GraduationCap size={16} aria-hidden="true" /> Batch &amp; Graduation
                                </h3>
                                <div className="space-y-1">
                                    <p className="text-base font-bold text-foreground">Bachelor of Engineering (AI &amp; DS)</p>
                                    <p className="text-xs text-muted-foreground font-semibold">Graduation Year: {member.graduation_year || '2026'}</p>
                                </div>
                            </motion.div>

                            {skills.length > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, y: 25 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
                                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                                    className="p-6 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden min-w-0"
                                >
                                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                                    <h3 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider flex items-center gap-2 mb-4">
                                        <Briefcase size={16} aria-hidden="true" /> Key Skills &amp; Focus
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {skills.map((skill: string) => (
                                            <motion.span
                                                key={skill}
                                                whileHover={{ scale: 1.05 }}
                                                className="px-3 py-1 rounded-xl bg-sky-500/10 border border-sky-500/20 text-xs font-bold text-sky-700 dark:text-sky-300 inline-block cursor-default"
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </div>

                        {achievements.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                                className="p-8 rounded-3xl border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/20 to-transparent pointer-events-none" aria-hidden="true" />
                                <h3 className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                                    <Award size={16} aria-hidden="true" /> Key Achievements
                                </h3>
                                <ul className="space-y-2.5 text-sm text-muted-foreground font-medium">
                                    {achievements.map((ach: string) => (
                                        <li key={ach} className="flex items-start gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 dark:bg-sky-400 mt-2 shrink-0" aria-hidden="true" />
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
