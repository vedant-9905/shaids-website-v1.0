'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Unhandled route error:', error);
    }, [error]);

    return (
        <div className="min-h-[100dvh] flex items-center justify-center px-4 py-24 relative overflow-x-clip">
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-destructive/15 rounded-full blur-[120px] pointer-events-none -z-10"
                aria-hidden="true"
            />
            <div className="max-w-md w-full text-center space-y-6 p-8 rounded-[2.5rem] border border-black/10 dark:border-white/15 bg-white/90 dark:bg-[#0c0919]/90 backdrop-blur-2xl shadow-xl">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center justify-center">
                    <AlertTriangle size={28} aria-hidden="true" />
                </div>
                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-foreground">
                        Something Went Wrong
                    </h1>
                    <p className="text-sm text-muted-foreground leading-relaxed mx-auto">
                        We ran into an unexpected issue rendering this page. You can try reloading this view or return to the homepage.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <Button onClick={() => reset()} variant="neon" className="rounded-full gap-2 font-bold">
                        <RotateCcw size={16} aria-hidden="true" />
                        Try Again
                    </Button>
                    <Button asChild variant="outline" className="rounded-full gap-2 font-bold">
                        <Link href="/">
                            <Home size={16} aria-hidden="true" />
                            Back to Home
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}

