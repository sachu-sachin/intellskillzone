"use client";
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Mail,
    Phone,
    MapPin,
    Facebook,
    Instagram,
    Twitter,
    Dribbble,
    Globe,
} from "lucide-react";
import { BackgroundGlow } from "@/components/ui/background-components";

export const TextHoverEffect = ({
    text,
    duration,
    className,
}: {
    text: string;
    duration?: number;
    automatic?: boolean;
    className?: string;
}) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const [cursor, setCursor] = useState({ x: 0, y: 0 });
    const [hovered, setHovered] = useState(false);
    const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

    useEffect(() => {
        if (svgRef.current && cursor.x !== null && cursor.y !== null) {
            const svgRect = svgRef.current.getBoundingClientRect();
            const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
            const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
            setMaskPosition({
                cx: `${cxPercentage}%`,
                cy: `${cyPercentage}%`,
            });
        }
    }, [cursor]);

    return (
        <svg
            ref={svgRef}
            width="100%"
            height="100%"
            viewBox="0 0 300 100"
            xmlns="http://www.w3.org/2000/svg"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
            className={cn("select-none uppercase cursor-pointer", className)}
        >
            <defs>
                <linearGradient
                    id="textGradient"
                    gradientUnits="userSpaceOnUse"
                    cx="50%"
                    cy="50%"
                    r="25%"
                >
                    {hovered && (
                        <>
                            <stop offset="0%" stopColor="#eab308" />
                            <stop offset="25%" stopColor="#ef4444" />
                            <stop offset="50%" stopColor="#80eeb4" />
                            <stop offset="75%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#8b5cf6" />
                        </>
                    )}
                </linearGradient>

                <motion.radialGradient
                    id="revealMask"
                    gradientUnits="userSpaceOnUse"
                    r="20%"
                    initial={{ cx: "50%", cy: "50%" }}
                    animate={maskPosition}
                    transition={{ duration: duration ?? 0, ease: "easeOut" }}
                >
                    <stop offset="0%" stopColor="white" />
                    <stop offset="100%" stopColor="black" />
                </motion.radialGradient>
                <mask id="textMask">
                    <rect
                        x="0"
                        y="0"
                        width="100%"
                        height="100%"
                        fill="url(#revealMask)"
                    />
                </mask>
            </defs>
            <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                strokeWidth="0.3"
                className="fill-transparent stroke-neutral-800 font-[helvetica] text-7xl font-bold dark:stroke-neutral-200"
                style={{ opacity: hovered ? 0.7 : 0 }}
            >
                {text}
            </text>
            <motion.text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                strokeWidth="0.3"
                className="fill-transparent stroke-indigo-500 font-[helvetica] text-7xl font-bold 
        dark:stroke-indigo-400"
                initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
                animate={{
                    strokeDashoffset: 0,
                    strokeDasharray: 1000,
                }}
                transition={{
                    duration: 4,
                    ease: "easeInOut",
                }}
            >
                {text}
            </motion.text>
            <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
                stroke="url(#textGradient)"
                strokeWidth="0.3"
                mask="url(#textMask)"
                className="fill-transparent font-[helvetica] text-7xl font-bold"
            >
                {text}
            </text>
        </svg>
    );
};


export default function HoverFooter() {
    // Footer link data
    const footerLinks = [
        {
            title: "About Us",
            links: [
                { label: "Company History", href: "#" },
                { label: "Meet the Team", href: "#" },
                { label: "Employee Handbook", href: "#" },
                { label: "Careers", href: "#" },
            ],
        },
        {
            title: "Helpful Links",
            links: [
                { label: "FAQs", href: "#" },
                { label: "Support", href: "#" },
                {
                    label: "Live Chat",
                    href: "#",
                    pulse: true,
                },
            ],
        },
    ];

    // Contact info data
    const contactInfo = [
        {
            icon: <Mail size={18} className="text-indigo-500 dark:text-indigo-400" />,
            text: "contact@intellskillzone.com",
            href: "mailto:contact@intellskillzone.com",
        },
        {
            icon: <Phone size={18} className="text-indigo-500 dark:text-indigo-400" />,
            text: "+91 96291 75606",
            href: "tel:+919629175606",
        },
        {
            icon: <MapPin size={18} className="text-indigo-500 dark:text-indigo-400" />,
            text: "Coimbatore, India",
        },
    ];

    // Social media icons
    const socialLinks = [
        { icon: <Facebook size={20} />, label: "Facebook", href: "#" },
        { icon: <Instagram size={20} />, label: "Instagram", href: "#" },
        { icon: <Twitter size={20} />, label: "Twitter", href: "#" },
        { icon: <Dribbble size={20} />, label: "Dribbble", href: "#" },
        { icon: <Globe size={20} />, label: "Globe", href: "#" },
    ];

    return (
        <footer className="relative bg-background mt-24">
            <BackgroundGlow>
                <div className="mx-auto max-w-7xl px-6 sm:px-10 py-14 soft-glass rounded-[2.5rem] relative overflow-hidden m-8 z-40">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
                        {/* Brand section */}
                        <div className="flex flex-col space-y-4">
                            <div className="flex items-center space-x-2">
                                <span className="text-indigo-600 dark:text-indigo-400 text-3xl font-extrabold">
                                    &hearts;
                                </span>
                                <span className="text-foreground text-3xl font-bold tracking-tighter">Intell Skill Zone</span>
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                High-Performance Websites & Data-Driven Digital Marketing that scales your business and dominates local search.
                            </p>
                        </div>

                        {/* Footer link sections */}
                        {footerLinks.map((section) => (
                            <div key={section.title}>
                                <h4 className="text-foreground text-lg font-semibold mb-6">
                                    {section.title}
                                </h4>
                                <ul className="space-y-3">
                                    {section.links.map((link) => (
                                        <li key={link.label} className="relative">
                                            <a
                                                href={link.href}
                                                className="text-muted-foreground hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                            >
                                                {link.label}
                                            </a>
                                            {link.pulse && (
                                                <span className="absolute top-0 right-[-10px] w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}

                        {/* Contact section */}
                        <div>
                            <h4 className="text-foreground text-lg font-semibold mb-6">
                                Contact Us
                            </h4>
                            <ul className="space-y-4 text-muted-foreground">
                                {contactInfo.map((item, i) => (
                                    <li key={i} className="flex items-center space-x-3">
                                        {item.icon}
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                            >
                                                {item.text}
                                            </a>
                                        ) : (
                                            <span className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                                {item.text}
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <hr className="border-t border-gray-200 dark:border-gray-800 my-8" />

                    {/* Footer bottom */}
                    <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0 text-muted-foreground">
                        {/* Social icons */}
                        <div className="flex space-x-6">
                            {socialLinks.map(({ icon, label, href }) => (
                                <a
                                    key={label}
                                    href={href}
                                    aria-label={label}
                                    className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>

                        {/* Copyright */}
                        <p className="text-center md:text-left">
                            &copy; {new Date().getFullYear()} Intell Skill Zone. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Text hover effect */}
                <div className="lg:flex hidden h-120 -mt-52 mb-0 overflow-hidden">
                    <TextHoverEffect text="IntellSkillZone" className="z-10" />
                </div>
            </BackgroundGlow>
        </footer>
    );
}
