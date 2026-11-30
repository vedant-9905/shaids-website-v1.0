import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { MotionProvider } from "@/components/providers/motion-provider";
import { ContentProvider } from "@/context/content-context";
import { Toaster } from "sonner";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0a20" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SHAIDS | Student Hub for AI & Data Science - ACPCE",
    template: "%s | SHAIDS ACPCE",
  },
  description:
    "Official portal of the Department of Artificial Intelligence & Data Science (AI & DS) at A. C. Patil College of Engineering (ACPCE), Navi Mumbai. Hub for student research, AI projects, NPTEL achievements, and flagship fests VECTORS, KURUKSHETRA & RHYTHMS.",
  keywords: [
    "SHAIDS",
    "ACPCE",
    "AI & DS",
    "Artificial Intelligence",
    "Data Science",
    "Navi Mumbai Engineering",
    "A. C. Patil College of Engineering",
    "VECTORS Fest",
    "KURUKSHETRA Fest",
    "RHYTHMS Fest",
    "SIGMOID Magazine",
    "Student Research",
    "Machine Learning",
  ],
  authors: [{ name: "Vedant Mahamunkar" }, { name: "Department of AI & DS, ACPCE" }],
  manifest: "/manifest.json",
  openGraph: {
    title: "SHAIDS | Student Hub for AI & Data Science - ACPCE",
    description:
      "Explore innovation, student research, hackathons, academic excellence, and annual flagship fests at ACPCE AI & DS Department.",
    url: SITE_URL,
    siteName: "SHAIDS ACPCE",
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHAIDS | Student Hub for AI & Data Science - ACPCE",
    description:
      "Official portal of the Department of Artificial Intelligence & Data Science at A. C. Patil College of Engineering.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/images/shaids-logo.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
};

const jsonLdData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: "SHAIDS - Department of Artificial Intelligence & Data Science, ACPCE",
  url: SITE_URL,
  logo: `${SITE_URL}/images/shaids-logo.png`,
  sameAs: ["https://instagram.com/shaids_acpce/"],
  parentOrganization: {
    "@type": "CollegeOrUniversity",
    name: "A. C. Patil College of Engineering",
    url: "https://acpce.ac.in",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Navi Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  department: "Artificial Intelligence & Data Science",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        {process.env.NEXT_PUBLIC_SUPABASE_URL && (
          <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>
            <QueryProvider>
              <ContentProvider>
                <Navbar />
                <main id="main-content" className="min-h-[100dvh]">
                  {children}
                </main>
                <Footer />
                <Toaster richColors position="top-right" />
              </ContentProvider>
            </QueryProvider>
          </MotionProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
