"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { BackgroundGlow } from "@/components/ui/background-components";
import { cn } from "@/lib/utils";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FeatureItem {
    id: number;
    title: string;
    year: string;
    image: string;
    imageTitle: string;
    description: string;
}

interface Feature197Props {
    features: FeatureItem[];
}

const defaultFeatures: FeatureItem[] = [
    {
        id: 1,
        title: "ElevenLabs",
        year: "2025",
        imageTitle: "Voice Synthesis Integration",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
        description:
            "Implemented cutting-edge voice AI to synthesize human-like speech for automated customer service, drastically reducing response time.",
    },
    {
        id: 2,
        title: "MedAssist AI",
        year: "2024",
        imageTitle: "Healthcare Intake Automation",
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
        description:
            "Built an intake automation system that cut admin time by 55% and improved patient onboarding efficiency by 38% across all clinics.",
    },
    {
        id: 3,
        title: "AutoTag Pro",
        year: "2023",
        imageTitle: "Smart Image Tagging",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
        description:
            "Developed a scalable neural network model to automatically tag and organize millions of user-uploaded images flawlessly.",
    }
];

const Feature197 = ({ features = defaultFeatures }: Feature197Props) => {
    const [activeTabId, setActiveTabId] = useState<number | null>(features[1]?.id || features[0]?.id);

    // Find active feature
    const activeFeature = features.find(f => f.id === activeTabId) || features[0];

    return (
        <section className="bg-background">
            <BackgroundGlow className="py-24">
                <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
                    <div className="flex w-full flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
                        {/* Left Typography & Accordion tabs */}
                        <div className="w-full lg:w-[45%]">
                            <div className="mb-10 space-y-4">
                                <div className="inline-flex items-center rounded-full soft-glass px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
                                    <Star className="w-3.5 h-3.5 mr-2 text-indigo-400 fill-indigo-200 dark:fill-indigo-900" />
                                    Projects
                                </div>
                                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                                    Our Latest Projects
                                </h2>
                                <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg mb-8">
                                    See how we turn bold ideas into automated AI solutions carefully crafted to optimize, scale, and deliver measurable results.
                                </p>
                            </div>

                            <Accordion type="single" className="w-full space-y-3" defaultValue={`item-${features[1]?.id || features[0]?.id}`}>
                                {features.map((tab) => (
                                    <AccordionItem
                                        key={tab.id}
                                        value={`item-${tab.id}`}
                                        className="border-none"
                                    >
                                        <AccordionTrigger
                                            onClick={() => setActiveTabId(tab.id)}
                                            className="cursor-pointer py-4 px-6 no-underline! transition duration-300 rounded-2xl group hover:no-underline [&>svg]:hidden flex items-center justify-between soft-glass"
                                        >
                                            <h6 className={cn("text-base font-medium transition-colors", tab.id === activeTabId ? "text-primary" : "text-secondary-foreground group-hover:text-primary")}>
                                                {tab.title}
                                            </h6>
                                            <span className={cn("text-sm font-semibold transition-colors", tab.id === activeTabId ? "text-primary" : "text-secondary-foreground group-hover:text-primary")}>
                                                {tab.year}
                                            </span>
                                        </AccordionTrigger>
                                        <AccordionContent className="pb-0 pt-4 px-2">
                                            {/* Mobile view expanded image */}
                                            <div className="lg:hidden relative overflow-hidden rounded-3xl shadow-lg mt-2">
                                                <img
                                                    src={tab.image}
                                                    alt={tab.imageTitle}
                                                    className="w-full h-64 object-cover"
                                                />
                                                <div className="absolute inset-x-0 bottom-0 bg-zinc-900/90 dark:bg-black/90 backdrop-blur-md p-6 border-t border-white/5">
                                                    <h3 className="text-xl font-semibold text-white mb-2">{tab.imageTitle}</h3>
                                                    <p className="text-zinc-300 text-sm leading-relaxed">{tab.description}</p>
                                                </div>
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </div>

                        {/* Right Image Display (Desktop) - Outer Glassy Container */}
                        <div className="relative hidden w-full lg:w-[55%] lg:flex p-3 sm:p-4 soft-glass rounded-lg">
                            {/* Inner Image Container */}
                            <div className="relative w-full h-full flex flex-col overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-800 self-stretch min-h-[500px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.1),0_4px_20px_rgba(0,0,0,0.1)] dark:shadow-[inset_0_2px_6px_rgba(0,0,0,0.4),0_4px_20px_rgba(0,0,0,0.4)] border border-zinc-200/50 dark:border-zinc-700/50">
                                <img
                                    key={activeFeature.id}
                                    src={activeFeature.image}
                                    alt={activeFeature.imageTitle}
                                    className="absolute inset-0 w-full h-full object-cover animate-in fade-in zoom-in-95 duration-500"
                                />
                                {/* Overlay Panel */}
                                <div className="absolute inset-x-0 bottom-0 bg-zinc-900/10 dark:bg-black/10 backdrop-blur-xl p-8 lg:p-10 border-t border-white/5 translate-y-0 transform transition-transform">
                                    <h3 className="text-2xl font-semibold text-white mb-3 animate-in slide-in-from-bottom-2 fade-in duration-500">{activeFeature.imageTitle}</h3>
                                    <p className="text-zinc-300 text-base leading-relaxed animate-in slide-in-from-bottom-4 fade-in duration-700">{activeFeature.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </BackgroundGlow>
        </section>
    );
};

export { Feature197 };
