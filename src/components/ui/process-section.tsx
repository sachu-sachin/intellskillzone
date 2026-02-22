import { BarChart2, Share2, Rocket, HeadphonesIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { BackgroundGlow } from "@/components/ui/background-components";

const PROCESS_STEPS = [
    {
        id: "1",
        title: "Strategy & Assessment",
        description: "We audit your current online presence, identify gaps, and outline a data-driven strategy tailored to your business goals.",
        icon: Share2,
        stepLabel: "Step 1",
        containerClassName: "hover:shadow-[0_8px_40px_rgba(79,70,229,0.1)] bg-white/40 dark:bg-zinc-900/40",
        iconClassName: "text-indigo-700 dark:text-indigo-400",
    },
    {
        id: "2",
        title: "Execution & Optimization",
        description: "From building high-converting websites to launching optimized Meta Ads and GMB profiles, we execute with precision.",
        icon: Rocket,
        stepLabel: "Step 2",
        containerClassName: "hover:shadow-[0_8px_40px_rgba(79,70,229,0.1)] bg-white/40 dark:bg-zinc-900/40",
        iconClassName: "text-indigo-700 dark:text-indigo-400",
    },
    {
        id: "3",
        title: "Growth & Scaling",
        description: "We track performance continuously, A/B test variations, and scale your campaigns to maximize your Return on Ad Spend.",
        icon: HeadphonesIcon,
        stepLabel: "Step 3",
        containerClassName: "hover:shadow-[0_8px_40px_rgba(168,85,247,0.1)] bg-linear-to-br from-white/40 to-pink-50/30 dark:from-zinc-900/40 dark:to-pink-900/10",
        iconClassName: "text-purple-700 dark:text-purple-400",
    }
];

function ProcessCard({ data }: { data: typeof PROCESS_STEPS[0] }) {
    const Icon = data.icon;
    return (
        <div className={cn(
            "relative group rounded-3xl backdrop-blur-xl border border-white/60 dark:border-white/10 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-1",
            data.containerClassName
        )}>
            <div className="absolute top-8 right-8 w-8 h-8 rounded-full bg-white dark:bg-zinc-800 shadow-[0_2px_15px_rgba(0,0,0,0.08)] flex items-center justify-center text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {data.id}
            </div>
            <div className="mb-6 w-12 h-12 rounded-2xl bg-white dark:bg-zinc-800 shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                <Icon className={cn("w-6 h-6 stroke-[1.5]", data.iconClassName)} />
            </div>
            <h3 className="text-xl font-medium tracking-tight mb-4 text-zinc-900 dark:text-zinc-100">{data.title}</h3>
            <p className="text-base text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed font-normal">
                {data.description}
            </p>
            <div className="inline-flex items-center rounded-full bg-white dark:bg-zinc-800 shadow-[0_2px_10px_rgba(0,0,0,0.06)] px-4 py-1.5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                {data.stepLabel}
            </div>
        </div>
    );
}

export function ProcessSection() {
    return (
        <section className="relative overflow-hidden bg-background">
            <BackgroundGlow className="pb-24 pt-10">
                <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

                    {/* Header content */}
                    <div className="flex flex-col items-center justify-center text-center space-y-4 mb-16">
                        <div className="inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 backdrop-blur-sm">
                            <BarChart2 className="w-3.5 h-3.5 mr-2 text-indigo-500" />
                            Process
                        </div>

                        <div className="flex items-center justify-center w-full gap-4 max-w-3xl">
                            <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1"></div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                                Process Is Performance
                            </h2>
                            <div className="h-px bg-zinc-200 dark:bg-zinc-800 flex-1"></div>
                        </div>

                        <p className="text-muted-foreground pt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
                            Strategic, AI-driven steps built to grow your business faster, smarter, and stronger with measurable results
                        </p>
                    </div>

                    {/* Cards row */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                        {PROCESS_STEPS.map((step) => (
                            <ProcessCard key={step.id} data={step} />
                        ))}
                    </div>

                    {/* Stats strip */}
                    <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-20 border-t border-zinc-200 dark:border-zinc-800 pt-12">

                        <div className="flex flex-col items-center text-center space-y-1">
                            <span className="text-3xl font-bold text-indigo-900 dark:text-indigo-400">250+</span>
                            <span className="text-sm font-medium text-muted-foreground">Local Businesses Grown</span>
                        </div>

                        <div className="h-12 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block"></div>

                        <div className="flex flex-col items-center text-center space-y-1">
                            <span className="text-3xl font-bold text-indigo-900 dark:text-indigo-400">10k+</span>
                            <span className="text-sm font-medium text-muted-foreground">Total Leads Generated</span>
                        </div>

                        <div className="h-12 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block"></div>

                        <div className="flex flex-col items-center text-center space-y-1">
                            <span className="text-3xl font-bold text-indigo-900 dark:text-indigo-400">4.9</span>
                            <span className="text-sm font-medium text-muted-foreground">Average Client Rating</span>
                        </div>

                    </div>

                </div>
            </BackgroundGlow>
        </section>
    );
}
