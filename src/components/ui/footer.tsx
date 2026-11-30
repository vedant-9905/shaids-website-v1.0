import Link from 'next/link';
import { Instagram } from 'lucide-react';

export function Footer() {
    return (
        <footer className="border-t border-black/[0.08] dark:border-white/10 bg-zinc-100/70 dark:bg-[#06050e]/80 backdrop-blur-xl py-12 transition-colors duration-300">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white">
                        SHAIDS <span className="text-primary text-3xl leading-none" aria-hidden="true">.</span>
                    </Link>
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 text-center md:text-left">
                        Student&apos;s Hub for AI &amp; DS at ACPCE.<br />
                        Innovating the Future.
                    </p>
                    <Link
                        href="/admin"
                        className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors mt-1 font-medium py-1"
                    >
                        Admin Panel
                    </Link>
                </div>

                <nav aria-label="Social media links">
                    <div className="flex gap-6">
                        <Link
                            href="https://instagram.com/shaids_acpce/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="SHAIDS on Instagram"
                            className="text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors flex items-center gap-2 min-w-[44px] min-h-[44px] justify-center px-2"
                        >
                            <Instagram size={20} aria-hidden="true" />
                            <span className="hidden sm:inline text-sm font-medium">Instagram</span>
                        </Link>
                    </div>
                </nav>

                <div className="flex flex-col items-center md:items-end gap-2">
                    <p className="text-xs text-zinc-600 dark:text-zinc-400" suppressHydrationWarning>
                        &copy; {new Date().getFullYear()} Vedant Mahamunkar. All rights reserved.
                    </p>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400">
                        Developed for SHAIDS &mdash; Dept. of AI &amp; DS, ACPCE.
                    </p>
                    <div className="flex items-center gap-3 mt-1">
                        <Link href="/privacy" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors py-1">
                            Privacy Policy
                        </Link>
                        <span className="text-zinc-500 dark:text-zinc-500 text-xs" aria-hidden="true">·</span>
                        <Link href="/terms" className="text-xs text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors py-1">
                            Terms of Use
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
