import { Github } from "lucide-react";
import sallaLogo from "@/assets/salla-logo.png";

export function Header() {
  return (
    <header className="w-full py-4 px-6 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src={sallaLogo} alt="Salla" className="h-10 w-auto" />
          <div className="h-8 w-px bg-border" />
          <div>
            <h1 className="font-semibold text-foreground">SDET AI Mentor</h1>
            <p className="text-xs text-muted-foreground">Automation Prompt Generator</p>
          </div>
        </div>
        
        <a
          href="https://github.com/SallaApp/Automation-Test-Store-Playwright"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
        >
          <Github className="w-4 h-4" />
          <span className="hidden sm:inline">Go To Playwright Automation Repository</span>
        </a>
      </div>
    </header>
  );
}
