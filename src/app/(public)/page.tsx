import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { FeatureShowcase } from "@/components/home/feature-showcase";

export const metadata: Metadata = {
    alternates: {
        canonical: "/",
    },
};

export default function Home() {
    return (
        <div className="flex flex-col min-h-[100dvh]">
            <Hero />
            <About />
            <FeatureShowcase />
        </div>
    );
}
