'use client';

import React, { useEffect, useState, useRef, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import Link from 'next/link';
import { Shield, LogOut, ExternalLink, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const INACTIVITY_TIMEOUT_MS = 3 * 60 * 1000; // 3 minutes

export function AdminShell({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authenticated, setAuthenticated] = useState<boolean | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const isLoginRoute = pathname === '/admin/login';

    const handleLogout = useCallback((isAuto = false) => {
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem('shaids_admin_session');
        }
        if (supabase) {
            supabase.auth.signOut().catch(() => {});
        }
        setAuthenticated(false);
        if (isAuto) {
            toast.warning('Logged out due to inactivity');
        } else {
            toast.info('Logged out successfully');
        }
        router.push('/admin/login');
    }, [router]);

    const resetTimer = useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            handleLogout(true);
        }, INACTIVITY_TIMEOUT_MS);
    }, [handleLogout]);

    useEffect(() => {
        if (isLoginRoute) return;

        let cancelled = false;

        async function checkAuth() {
            let isUserAuthenticated = false;

            if (isSupabaseConfigured && supabase) {
                // Always verify real Supabase session when configured (never trust sessionStorage alone).
                try {
                    const sessionPromise = supabase.auth.getSession().catch(() => ({ data: { session: null } }));
                    const timeoutPromise = new Promise<{ data: { session: null } }>((resolve) =>
                        setTimeout(() => resolve({ data: { session: null } }), 3000)
                    );
                    const res = await Promise.race([sessionPromise, timeoutPromise]);
                    if (res?.data?.session) {
                        isUserAuthenticated = true;
                    } else {
                        sessionStorage.removeItem('shaids_admin_session');
                    }
                } catch (err) {
                    console.warn('Supabase auth session check failed:', err);
                }
            } else {
                // Local dev demo mode fallback when Supabase env vars are absent
                const localSession = sessionStorage.getItem('shaids_admin_session');
                if (localSession) {
                    try {
                        const parsed = JSON.parse(localSession);
                        if (parsed && parsed.authenticated) {
                            isUserAuthenticated = true;
                        }
                    } catch {
                        sessionStorage.removeItem('shaids_admin_session');
                    }
                }
            }

            if (cancelled) return;
            setAuthenticated(isUserAuthenticated);
            if (!isUserAuthenticated) {
                router.replace('/admin/login');
            }
        }

        checkAuth();

        let authListener: { data: { subscription: { unsubscribe: () => void } } } | null = null;
        if (isSupabaseConfigured && supabase) {
            authListener = supabase.auth.onAuthStateChange((_event, session) => {
                if (cancelled) return;
                const active = Boolean(session);
                setAuthenticated(active);
                if (!active) {
                    sessionStorage.removeItem('shaids_admin_session');
                    router.replace('/admin/login');
                }
            });
        }

        return () => {
            cancelled = true;
            authListener?.data.subscription.unsubscribe();
        };
    }, [isLoginRoute, router]);

    useEffect(() => {
        if (authenticated === true && !isLoginRoute) {
            resetTimer();

            const activityEvents = ['mousemove', 'keydown', 'mousedown', 'touchstart', 'scroll'];
            const handleUserActivity = () => resetTimer();

            activityEvents.forEach(evt => window.addEventListener(evt, handleUserActivity, { passive: true }));

            return () => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
                activityEvents.forEach(evt => window.removeEventListener(evt, handleUserActivity));
            };
        }
    }, [authenticated, isLoginRoute, resetTimer]);

    if (isLoginRoute) {
        return <>{children}</>;
    }

    if (authenticated !== true) {
        return (
            <div className="min-h-[100dvh] flex items-center justify-center bg-background text-muted-foreground text-sm">
                <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                    <span>{authenticated === false ? 'Redirecting to Admin Login...' : 'Checking Admin Session...'}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-[100dvh] bg-background text-foreground flex flex-col pt-24 md:pt-28">
            {/* Top Admin Sub-Header Bar (uses landmark-safe region inside RootLayout <main>) */}
            <div className="w-full px-4 mb-6 z-30">
                <div
                    role="region"
                    aria-label="Admin dashboard controls"
                    className="container mx-auto rounded-full bg-white/90 dark:bg-[#0c0919]/80 backdrop-blur-3xl border border-black/10 dark:border-white/10 shadow-lg dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-6 py-3 flex flex-wrap items-center justify-between gap-3 transition-all"
                >
                    <div className="flex items-center gap-4 min-w-0">
                        <Link href="/admin" className="flex items-center gap-2.5 font-bold text-base md:text-lg min-w-0">
                            <div className="p-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                                <Shield size={18} aria-hidden="true" />
                            </div>
                            <span className="truncate">SHAIDS <span className="text-primary">Admin Panel</span></span>
                        </Link>

                        <div className="hidden md:flex items-center gap-3 ml-2">
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider text-[10px]">
                                {isSupabaseConfigured ? 'Connected to Supabase DB' : 'Local Storage Mode'}
                            </span>
                            <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium bg-black/5 dark:bg-white/5 px-2.5 py-1 rounded-full border border-black/5 dark:border-white/5">
                                <Clock size={12} className="text-amber-600 dark:text-amber-400" aria-hidden="true" /> Auto logout: 3m inactivity
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <Button variant="outline" size="sm" className="rounded-full text-xs gap-1.5 min-h-[40px] border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:bg-black/10 hover:dark:bg-white/10" asChild>
                            <Link href="/" target="_blank" rel="noopener noreferrer">
                                <ExternalLink size={14} aria-hidden="true" /> View Live Site
                            </Link>
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => handleLogout(false)} className="rounded-full text-xs gap-1.5 min-h-[40px] text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-500/10">
                            <LogOut size={14} aria-hidden="true" /> Sign Out
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Admin Body */}
            <div className="flex-1 px-4 max-w-7xl w-full mx-auto min-w-0">
                {children}
            </div>
        </div>
    );
}

