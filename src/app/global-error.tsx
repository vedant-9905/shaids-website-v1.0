'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Unhandled global error:', error);
    }, [error]);

    return (
        <html lang="en" className="dark">
            <body className="min-h-[100dvh] bg-[#0e0a20] text-white flex items-center justify-center p-6 font-sans antialiased">
                <main className="max-w-md w-full text-center space-y-5 p-8 rounded-3xl border border-white/15 bg-white/5 backdrop-blur-xl shadow-2xl">
                    <h1 className="text-2xl font-black tracking-tight">Application Error</h1>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                        A critical error occurred while loading the SHAIDS portal. Please refresh or try recovering below.
                    </p>
                    <div className="flex flex-wrap gap-3 justify-center pt-2">
                        <button
                            type="button"
                            onClick={() => reset()}
                            className="px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center rounded-full bg-violet-600 hover:bg-violet-500 text-white text-sm font-bold transition-colors cursor-pointer"
                        >
                            Reload Application
                        </button>
                        <Link
                            href="/"
                            className="px-5 py-2.5 min-h-[44px] inline-flex items-center justify-center rounded-full border border-white/20 hover:bg-white/10 text-white text-sm font-bold transition-colors"
                        >
                            Home
                        </Link>
                    </div>
                </main>
            </body>
        </html>
    );
}

