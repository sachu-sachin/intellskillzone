import { Feature197 } from "@/components/ui/accordion-feature-section"

const demoData = {
    features: [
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
    ],
};

function Feature197Demo() {
    return <Feature197 {...demoData} />;
}

export { Feature197Demo };
