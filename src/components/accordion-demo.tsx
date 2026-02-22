import { Feature197 } from "@/components/ui/accordion-feature-section"

const demoData = {
    features: [
        {
            id: 1,
            title: "Website Development",
            year: "High-Performance",
            imageTitle: "Designed for Conversion",
            image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
            description:
                "Fast, responsive, and SEO-optimized websites that build trust, rank higher on Google, and generate real leads for your business.",
        },
        {
            id: 2,
            title: "Google My Business",
            year: "Local SEO",
            imageTitle: "Dominate Local Search",
            image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800",
            description:
                "Profile setup, map rankings, and optimization to turn local searches into real calls, visits, and high-intent leads.",
        },
        {
            id: 3,
            title: "Meta Ads Management",
            year: "Lead Generation",
            imageTitle: "High-Converting Campaigns",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
            description:
                "Data-driven Instagram & Facebook ad campaigns tailored to reach the right audience, maximize ROAS, and scale your sales profitably.",
        }
    ],
};

function Feature197Demo() {
    return <Feature197 {...demoData} />;
}

export { Feature197Demo };
