import { cn } from "@/lib/utils";

export const BackgroundGlow = ({ children, className }: { children?: React.ReactNode, className?: string }) => {
    return (
        <div className={cn("relative w-full overflow-hidden", className)}>
            {/* Soft Yellow Glow */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `
            radial-gradient(circle at center, #FFF991 10%, transparent 60%)
          `,
                    opacity: 0.15,
                    mixBlendMode: "multiply",
                }}
            />

            {/* Dark mode glow adjustment */}
            <div
                className="hidden dark:block absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `
            radial-gradient(circle at center, rgba(255, 249, 145, 0.4) 10%, transparent 60%)
          `,
                    opacity: 0.2,
                    mixBlendMode: "screen",
                }}
            />

            {/* Content */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    );
};
