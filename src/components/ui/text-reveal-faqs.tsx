'use client'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { motion } from "framer-motion";
import { BackgroundGlow } from "@/components/ui/background-components";
import { Mail } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

export default function FAQs() {
    const faqItems = [
        {
            id: 'item-1',
            question: 'What is included in Google My Business optimization?',
            answer: 'We provide complete profile setup, verification, local SEO keyword optimization, category and service tuning, and ongoing improvements to your Google Maps ranking to drive more local calls and walk-ins.',
        },
        {
            id: 'item-2',
            question: 'Why does my business need a professional website?',
            answer: 'A slow or outdated website costs you customers. We build fast, mobile-friendly, SEO-optimized, and conversion-focused websites that look premium and function as your 24/7 sales engine.',
        },
        {
            id: 'item-3',
            question: 'How do Meta Ads (Facebook & Instagram) help my business?',
            answer: 'Meta Ads allow you to reach potential customers instantly. We use precise targeting and high-converting creatives to generate consistent, quality leads and maximize your return on ad spend (ROAS).',
        },
        {
            id: 'item-4',
            question: 'Where is Intell Skill Zone located?',
            answer: 'We are proudly based in Coimbatore, India, but we work with businesses locally and globally to improve their digital presence and scale their operations.',
        },
        {
            id: 'item-5',
            question: 'Do you work with businesses outside of Coimbatore?',
            answer: 'Yes! While we have a strong local presence, our digital marketing, web development, and Meta Ads services are highly effective for businesses and e-commerce brands anywhere.',
        },
        {
            id: 'item-6',
            question: 'How much do your services cost?',
            answer: 'Our new Google Profile setup starts at ₹5,000, website development begins at ₹8,000, and comprehensive Meta Ads management starts at ₹10,000/month. Contact us for a free quote tailored exactly to your needs!',
        },
    ];

    return (
        <section className="bg-background pt-8 pb-16">
            <BackgroundGlow className="py-16 md:py-24">
                <div className="mx-auto max-w-7xl px-6 sm:px-10 py-12">

                    {/* Header Row */}
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-16 w-full">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium text-foreground tracking-tight lg:w-1/3">
                            Questions answered
                        </h2>
                        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed lg:w-1/3 lg:text-center">
                            We're here to help you and solve objections. Find answers to the most common questions below.
                        </p>
                        <div className="lg:w-1/3 flex justify-start lg:justify-end">
                            <motion.div className="inline-block relative">
                                <motion.div
                                    style={{ borderRadius: "100px" }}
                                    className="absolute inset-0 bg-black/5 dark:bg-white/10 backdrop-blur-md border border-black/10 dark:border-white/20 shadow-[0_0_15px_rgba(0,0,0,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                                />
                                <div className="relative p-1.5">
                                    <InteractiveHoverButton className="border-none bg-indigo-600 dark:bg-indigo-600 text-white shadow-sm font-semibold tracking-wide">
                                        Contact Sales Now
                                    </InteractiveHoverButton>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                    {/* FAQ Grid */}
                    <Accordion
                        type="single"
                        collapsible
                        className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4 w-full">
                        {faqItems.map((item) => (
                            <AccordionItem
                                key={item.id}
                                value={item.id}
                                className="border border-zinc-200 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl px-6 data-[state=open]:border-zinc-900 dark:data-[state=open]:border-zinc-300 transition-colors">
                                <AccordionTrigger className="cursor-pointer text-sm sm:text-base font-medium hover:no-underline text-left py-4 sm:py-5">
                                    {item.question}
                                </AccordionTrigger>
                                <AccordionContent>
                                    <BlurredStagger text={item.answer} />
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>

                    {/* Bottom Email Contact */}
                    <div className="mt-16 flex justify-center w-full">
                        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 px-5 py-2.5 text-sm text-zinc-800 dark:text-zinc-200 backdrop-blur-md font-medium shadow-sm">
                            <Mail className="w-4 h-4 text-muted-foreground" />
                            <span>Feel free to mail us for any enquiries : <a href="mailto:contact@intellskillzone.com" className="underline hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">contact@intellskillzone.com</a></span>
                        </div>
                    </div>
                </div>
            </BackgroundGlow>
        </section>
    )
}

export const BlurredStagger = ({
    text = "built by ruixen.com",
}: {
    text: string;
}) => {
    const headingText = text;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.015,
            },
        },
    };

    const letterAnimation = {
        hidden: {
            opacity: 0,
            filter: "blur(10px)",
        },
        show: {
            opacity: 1,
            filter: "blur(0px)",
        },
    };

    return (
        <>
            <div className="w-full">
                <motion.p
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="text-base leading-relaxed break-words whitespace-normal text-muted-foreground"
                >
                    {headingText.split("").map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterAnimation}
                            transition={{ duration: 0.3 }}
                            className="inline-block"
                        >
                            {char === " " ? "\u00A0" : char}
                        </motion.span>
                    ))}
                </motion.p>
            </div>
        </>
    );
};
