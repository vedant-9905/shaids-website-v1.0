import React from 'react';
import type { Metadata } from 'next';
import { AboutNavigationTabs } from '@/components/ui/about-navigation-tabs';
import { AboutBannerHeading } from '@/components/ui/about-banner-heading';
import { SITE_URL, DEFAULT_OG_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
    title: {
        default: 'About Department',
        template: '%s | SHAIDS ACPCE',
    },
    description: 'Learn about the Department of Artificial Intelligence & Data Science at ACPCE, established vision & mission, leadership messages, and academic achievements.',
    openGraph: {
        title: 'About Department | SHAIDS ACPCE',
        description: 'Empowering students through academic excellence, innovation, and industry leadership in AI & DS at ACPCE Navi Mumbai.',
        url: `${SITE_URL}/about/overview`,
        siteName: 'SHAIDS ACPCE',
        locale: 'en_US',
        type: 'website',
        images: [DEFAULT_OG_IMAGE],
    },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="container mx-auto px-4 pt-32 pb-24 max-w-6xl">
            {/* About Section Header */}
            <div className="mb-10 text-center space-y-3">
                <AboutBannerHeading />
                <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
                    Empowering students through academic excellence, innovation, and industry leadership.
                </p>
            </div>

            {/* Sub-Navigation Tabs */}
            <AboutNavigationTabs />

            {/* Page Content */}
            <div>{children}</div>
        </div>
    );
}
