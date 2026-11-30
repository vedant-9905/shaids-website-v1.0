'use client';

import React, { useRef } from 'react';
import { X } from 'lucide-react';
import { useDialogBehavior } from '@/lib/use-dialog';

interface AdminModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    maxWidthClass?: string;
    children: React.ReactNode;
}

/**
 * Accessible dialog shell for Admin CMS modals with Escape-to-close,
 * focus trapping, and viewport-safe `dvh` sizing.
 */
export function AdminModal({
    isOpen,
    onClose,
    title,
    maxWidthClass = 'max-w-lg',
    children,
}: AdminModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null);
    useDialogBehavior(isOpen, onClose, dialogRef);

    if (!isOpen) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
            <div
                ref={dialogRef}
                tabIndex={-1}
                className={`relative w-full ${maxWidthClass} max-h-[90dvh] flex flex-col p-6 rounded-[2.5rem] border border-white/15 bg-[#0a0a0f] text-white shadow-2xl space-y-4`}
            >
                <div className="flex items-center justify-between pb-3 border-b border-white/10 shrink-0">
                    <h3 className="text-lg font-bold">{title}</h3>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label={`Close ${title}`}
                        className="p-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
                    >
                        <X size={18} aria-hidden="true" />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

