import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: '404 — Page Not Found',
    description: 'The page you are looking for does not exist. Return to the SHAIDS portal.',
    robots: { index: false, follow: false },
};

export default function NotFound() {
    return (
        <div className="min-h-[100dvh] flex items-center justify-center px-4 py-24 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/15 rounded-full blur-[120px] pointer-events-none -z-10" aria-hidden="true" />

            <div className="text-center space-y-6 max-w-lg">
                <p className="text-xs font-black uppercase tracking-widest text-primary/80">404 Error</p>
                <h1 className="text-7xl sm:text-9xl font-black tracking-tighter text-gradient leading-none">404</h1>
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Page Not Found</h2>
                <p className="text-muted-foreground text-base leading-relaxed max-w-sm mx-auto">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-primary-foreground font-bold text-sm hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]"
                    >
                        Return to Home
                    </Link>
                    <Link
                        href="/events"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-foreground font-bold text-sm hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
                    >
                        Browse Events
                    </Link>
                </div>
            </div>
        </div>
    );
}

