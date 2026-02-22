"use client";

import React from "react";
import { motion } from "framer-motion";
import { BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

// Props interface for the component
export interface AnimatedMarqueeHeroProps {
    title: React.ReactNode;
    description: string;
    ctaText: string;
    images: string[];
    className?: string;
}



// The main hero component
export const AnimatedMarqueeHero: React.FC<AnimatedMarqueeHeroProps> = ({
    title,
    description,
    ctaText,
    images,
    className,
}) => {
    // Animation variants for the text content
    const FADE_IN_ANIMATION_VARIANTS: any = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
    };

    // Duplicate images for a seamless loop
    const duplicatedImages = [...images, ...images];

    return (
        <div
            className={cn(
                "relative w-full h-[80vh] min-h-[600px] overflow-hidden flex flex-col items-center justify-center text-center px-4",
                className
            )}
        >
            <div className="z-10 flex flex-col items-center mb-20 md:mb-32 w-full px-4 text-center">
                <div className="flex flex-col items-center justify-center text-center space-y-4 mb-4 w-full">
                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={FADE_IN_ANIMATION_VARIANTS}
                        className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 backdrop-blur-sm"
                    >
                        <BarChart2 className="w-3.5 h-3.5 mr-2 text-indigo-500" />
                        Process
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        animate="show"
                        variants={FADE_IN_ANIMATION_VARIANTS}
                        className="flex items-center justify-center w-full gap-4 max-w-3xl"
                    >
                        <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1 hidden sm:block"></div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                            Process Is Performance
                        </h2>
                        <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1 hidden sm:block"></div>
                    </motion.div>

                    <motion.p
                        initial="hidden"
                        animate="show"
                        variants={FADE_IN_ANIMATION_VARIANTS}
                        transition={{ delay: 0.5 }}
                        className="text-muted-foreground pt-2 max-w-2xl text-sm sm:text-base leading-relaxed"
                    >
                        Strategic, AI-driven steps built to grow your business faster, smarter, and stronger with measurable results
                    </motion.p>
                </div>

                {/* Call to Action Button */}
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={FADE_IN_ANIMATION_VARIANTS}
                    transition={{ delay: 0.6 }}
                    className="mt-8"
                >
                    <motion.div className="inline-block relative">
                        {/* The expanding background element */}
                        <motion.div
                            style={{ borderRadius: "100px" }}
                            className="absolute inset-0 bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        />
                        <div className="relative p-1.5">
                            <InteractiveHoverButton className="border-none bg-primary text-white shadow-sm font-semibold tracking-wide">{ctaText}</InteractiveHoverButton>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Animated Image Marquee */}
            <div className="absolute bottom-0 left-0 w-full h-[45%] md:h-1/2 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)] dark:[mask-image:linear-gradient(to_bottom,transparent,black_20%,black_90%,transparent)]">
                <motion.div
                    className="flex gap-4 md:gap-6 px-4"
                    animate={{
                        x: ["0%", "-50%"],
                        transition: {
                            ease: "linear",
                            duration: 40,
                            repeat: Infinity,
                        },
                    }}
                >
                    {duplicatedImages.map((src, index) => (
                        <div
                            key={index}
                            className="relative aspect-[3/4] h-56 md:h-72 lg:h-80 flex-shrink-0"
                            style={{
                                rotate: `${(index % 2 === 0 ? -3 : 4)}deg`,
                                marginTop: `${(index % 3 === 0 ? 1 : index % 3 === 1 ? -1 : 0)}rem`
                            }}
                        >
                            <img
                                src={src}
                                alt={`Showcase image ${index + 1}`}
                                className="w-full h-full object-cover rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/20"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    );
};
