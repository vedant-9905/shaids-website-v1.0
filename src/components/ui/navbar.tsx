'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ModeToggle } from '@/components/mode-toggle';

const navLinks = [
    { name: 'About', href: '/about/overview' },
    { name: 'Events', href: '/events' },
    { name: 'Resources', href: '/resources' },
    { name: 'Team', href: '/team' },
    { name: 'Staff', href: '/staff' },
];

export function Navbar() {
    const pathname = usePathname();
    // Derive drawer openness from the pathname it was opened on so route changes
    // close the drawer immediately without cascading setState-in-effect renders.
    const [openForPath, setOpenForPath] = React.useState<string | null>(null);
    const isOpen = openForPath === pathname;
    const toggleBtnRef = React.useRef<HTMLButtonElement>(null);

    const closeMenu = React.useCallback(() => {
        setOpenForPath(null);
    }, []);

    // Lock background scroll and allow Escape to dismiss mobile nav
    React.useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpenForPath(null);
                toggleBtnRef.current?.focus();
            }
        };

        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [isOpen]);

    return (
        <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            {/* Skip to main content (keyboard / screen-reader) */}
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:font-semibold focus:text-sm focus:shadow-lg"
            >
                Skip to content
            </a>

            {/* Backdrop overlay for outside tap to close mobile drawer */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={closeMenu}
                        aria-hidden="true"
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs md:hidden z-30"
                    />
                )}
            </AnimatePresence>

            <div className="relative z-40 w-full container mx-auto rounded-full bg-white/25 dark:bg-black/30 backdrop-blur-2xl backdrop-saturate-150 border border-black/10 dark:border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_8px_32px_rgba(0,0,0,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_32px_rgba(0,0,0,0.5)] flex items-center justify-between px-6 py-3 transition-all duration-300 hover:bg-white/35 dark:hover:bg-black/40 hover:border-black/20 dark:hover:border-white/30">

                {/* Left group: Logo + Separator + Nav */}
                <div className="flex items-center gap-4 min-w-0">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group shrink-0" suppressHydrationWarning>
                        <div className="w-9 h-9 transition-transform group-hover:scale-110 shrink-0" suppressHydrationWarning>
                            <Image src="/images/shaids-logo.png" alt="SHAIDS Logo" width={36} height={36} priority className="object-contain" />
                        </div>
                        <div className="hidden sm:flex flex-col gap-0.5 min-w-0">
                            <span className="text-xl font-bold tracking-tighter text-gradient leading-none">SHAIDS</span>
                            <span className="text-[10px] font-medium text-muted-foreground tracking-wide leading-none">
                                Student&apos;s Hub for AI &amp; DS
                            </span>
                        </div>
                    </Link>

                    {/* Separator */}
                    <div className="hidden md:block h-6 w-px bg-black/10 dark:bg-white/10 mx-1" aria-hidden="true" />

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
                        {navLinks.map(link => {
                            const isActive = pathname === link.href || (link.href.startsWith('/about') && pathname.startsWith('/about'));
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={isActive ? 'page' : undefined}
                                    className={cn(
                                        'relative text-sm font-medium px-3.5 py-2 rounded-full transition-colors',
                                        isActive
                                            ? 'text-primary font-bold'
                                            : 'text-muted-foreground hover:text-foreground dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                                    )}
                                >
                                    {link.name}
                                    {isActive && (
                                        <motion.span
                                            layoutId="navbar-indicator"
                                            className="absolute bottom-[2px] left-3 right-3 h-[1.5px] bg-primary/80 shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                                            transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Right side: ACPCE + Theme */}
                <div className="hidden md:flex items-center gap-3 shrink-0">
                    <Button
                        asChild
                        variant="ghost"
                        className="glass h-9 px-3 gap-2 hover:bg-black/5 dark:hover:bg-white/10 text-muted-foreground hover:text-foreground dark:hover:text-white rounded-full border border-black/10 dark:border-white/10 hover:border-white/20"
                    >
                        <Link href="https://acpce.ac.in" target="_blank" rel="noopener noreferrer">
                            <span className="w-5 h-5 shrink-0 flex items-center justify-center" suppressHydrationWarning>
                                <Image src="/images/acpce-logo-v2.png" alt="ACPCE" width={20} height={20} className="object-contain" />
                            </span>
                            <span className="text-xs font-medium hidden lg:inline">ACPCE</span>
                        </Link>
                    </Button>

                    <ModeToggle />
                </div>

                {/* Mobile toggle */}
                <div className="flex md:hidden items-center gap-1 sm:gap-2 shrink-0">
                    <ModeToggle />
                    <button
                        ref={toggleBtnRef}
                        type="button"
                        className="p-2 text-muted-foreground hover:text-primary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full"
                        onClick={() => setOpenForPath(isOpen ? null : pathname)}
                        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-nav"
                    >
                        {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown (mounted only when open so closed links aren't focusable and uses GPU transform/opacity only) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="mobile-nav"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Mobile navigation menu"
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="md:hidden absolute top-20 left-4 right-4 rounded-2xl overflow-hidden bg-white/75 dark:bg-[#070512]/70 backdrop-blur-2xl backdrop-saturate-150 border border-black/10 dark:border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_20px_50px_rgba(0,0,0,0.25)] origin-top z-40"
                    >
                        <nav className="flex flex-col p-4 gap-1" aria-label="Mobile navigation">
                            {navLinks.map(link => {
                                const isActive = pathname === link.href || (link.href.startsWith('/about') && pathname.startsWith('/about'));
                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        aria-current={isActive ? 'page' : undefined}
                                        className={cn(
                                            'text-base font-medium transition-colors px-4 py-3 rounded-xl min-h-[44px] flex items-center',
                                            isActive
                                                ? 'text-primary bg-primary/10 font-bold'
                                                : 'text-muted-foreground hover:text-foreground dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5'
                                        )}
                                        onClick={closeMenu}
                                    >
                                        {link.name}
                                    </Link>
                                );
                            })}
                            <Link
                                href="https://acpce.ac.in"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-base font-medium min-h-[44px]"
                                onClick={closeMenu}
                            >
                                Visit ACPCE <ExternalLink size={15} aria-hidden="true" />
                            </Link>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
