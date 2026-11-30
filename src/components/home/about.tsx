'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lightbulb, Users, Trophy, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
    {
        icon: <Users className="w-8 h-8 text-primary" aria-hidden="true" />,
        title: "Community Driven",
        description: "Built by students, for students. We foster a collaborative environment where knowledge is shared freely."
    },
    {
        icon: <Lightbulb className="w-8 h-8 text-secondary" aria-hidden="true" />,
        title: "Innovation First",
        description: "From Generative AI to Big Data, we explore the cutting edge of technology through hands-on projects."
    },
    {
        icon: <Trophy className="w-8 h-8 text-accent" aria-hidden="true" />,
        title: "Excellence",
        description: "Participate in seminars, webinars, workshops, and competitions to hone your skills and showcase your talent."
    }
];

export function About() {
    return (
        <section className="pt-20 pb-32 relative overflow-x-clip bg-gradient-to-b from-black/[0.02] dark:from-black/60 to-background/50 dark:bg-[#070512]/60 backdrop-blur-3xl shadow-[inset_0_0_100px_rgba(0,0,0,0.03)] dark:shadow-[inset_0_0_100px_rgba(0,0,0,0.8)]">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        className="text-3xl md:text-5xl font-bold mb-4"
                    >
                        About <span className="text-gradient">SHAIDS</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed"
                    >
                        SHAIDS is the vibrant heart of Department of Artificial Intelligence and Data Science at ACPCE. We bridge the gap between academic learning and industry demands.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-[2.5rem] border border-black/[0.08] dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/80 backdrop-blur-2xl shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.6)] relative overflow-hidden hover:border-black/20 dark:hover:border-white/30 transition-all duration-500 hover:-translate-y-2 group min-w-0"
                        >
                            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/20 to-transparent z-10 pointer-events-none" aria-hidden="true" />
                            <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ delay: 0.35 }}
                    className="flex justify-center mt-12 md:mt-16"
                >
                    <Button
                        asChild
                        size="lg"
                        className="rounded-full px-8 h-12 text-base font-semibold border border-primary/40 bg-primary/10 hover:bg-primary/20 text-foreground dark:text-white backdrop-blur-md transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(168,85,247,0.25)] hover:shadow-[0_0_35px_rgba(168,85,247,0.45)] cursor-pointer gap-2 group"
                    >
                        <Link href="/about/overview">
                            <span>Learn more about us</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
