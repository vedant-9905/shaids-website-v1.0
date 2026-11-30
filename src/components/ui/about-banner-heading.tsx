'use client';

import { usePathname } from 'next/navigation';

/**
 * Renders the shared About banner heading as `<h1>` on `/about/overview` and
 * `/about/messages` (where it is the primary page heading), and as a `<p>` on
 * `/about/achievements*` routes (which define their own section `<h1>`) so every
 * route keeps strictly one `<h1>`.
 */
export function AboutBannerHeading() {
    const pathname = usePathname();
    const isAchievementsRoute = pathname.startsWith('/about/achievements');
    const HeadingTag = isAchievementsRoute ? 'p' : 'h1';

    return (
        <HeadingTag className="text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground leading-tight">
            Department of <br />
            <span className="text-gradient">Artificial Intelligence </span>
            &amp; <span className="text-gradient">Data Science</span>
        </HeadingTag>
    );
}

