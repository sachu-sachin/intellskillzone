import { Home, Layers, Briefcase, FileText, HelpCircle } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export function NavBarDemo() {
    const navItems = [
        { name: 'Home', url: '#home', icon: Home },
        { name: 'Process', url: '#process', icon: Layers },
        { name: 'Services', url: '#services', icon: Briefcase },
        { name: 'Showcase', url: '#showcase', icon: FileText },
        { name: 'FAQ', url: '#faq', icon: HelpCircle }
    ]

    const logo = (
        <a href="#home" className="flex items-center gap-2 font-bold text-foreground hover:opacity-80 transition-opacity cursor-pointer">
            <span className="text-indigo-600 dark:text-indigo-400 text-2xl font-extrabold">&hearts;</span>
            <span className="hidden md:inline tracking-tight">Intell Skill Zone</span>
        </a>
    )

    return <NavBar items={navItems} logo={logo} />
}
