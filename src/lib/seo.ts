import type { Metadata } from 'next';

export const SITE_URL = 'https://shaids-acpce.org';
export const DEFAULT_OG_IMAGE = {
    url: `${SITE_URL}/og-image.jpg`,
    width: 1200,
    height: 630,
    alt: 'SHAIDS — Student Hub for AI & Data Science at ACPCE',
};

interface BuildPageMetadataOptions {
    title: string;
    description: string;
    path: string;
    ogTitle?: string;
    ogDescription?: string;
    noIndex?: boolean;
}

/**
 * Generates consistent, SEO-complete per-route Next.js metadata with canonical URL,
 * OpenGraph tags (preserving OG image & site metadata), and Twitter cards.
 */
export function buildPageMetadata({
    title,
    description,
    path,
    ogTitle,
    ogDescription,
    noIndex = false,
}: BuildPageMetadataOptions): Metadata {
    const resolvedOgTitle = ogTitle || `${title} | SHAIDS ACPCE`;
    const resolvedOgDescription = ogDescription || description;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;

    return {
        title,
        description,
        alternates: {
            canonical: normalizedPath,
        },
        openGraph: {
            title: resolvedOgTitle,
            description: resolvedOgDescription,
            url: `${SITE_URL}${normalizedPath === '/' ? '' : normalizedPath}`,
            siteName: 'SHAIDS ACPCE',
            locale: 'en_US',
            type: 'website',
            images: [DEFAULT_OG_IMAGE],
        },
        twitter: {
            card: 'summary_large_image',
            title: resolvedOgTitle,
            description: resolvedOgDescription,
            images: [DEFAULT_OG_IMAGE.url],
        },
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: false,
                  },
              }
            : {}),
    };
}

