'use client';

export function DetailLoadingState({ label }: { label: string }) {
    return (
        <div className="min-h-[60dvh] container mx-auto px-4 pt-40 pb-24 flex items-center justify-center">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>{label}</span>
            </div>
        </div>
    );
}
