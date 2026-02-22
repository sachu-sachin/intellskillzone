import { NavBarDemo } from "@/components/demo";
import DemoOne from "@/components/hero-demo";
import FAQs from "@/components/ui/text-reveal-faqs";
import HoverFooter from "@/components/ui/hover-footer";
import AnimatedHeroDemo from "@/components/hero-3-demo";
import { ProcessSection } from "@/components/ui/process-section";
import { Feature197Demo } from "@/components/accordion-demo";

export function App() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col relative w-full overflow-x-hidden">
            <NavBarDemo />
            <div id="home"><DemoOne /></div>
            <div id="process"><ProcessSection /></div>
            <div id="services"><Feature197Demo /></div>
            <div id="showcase"><AnimatedHeroDemo /></div>
            <div id="faq"><FAQs /></div>
            <HoverFooter />
        </div>
    );
}

export default App;