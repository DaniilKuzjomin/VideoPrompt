import { Button } from "@/components/ui/button";
import { MdLightMode, MdDarkMode } from "react-icons/md";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md">
      <div className="max-w-[1340px] mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#FF2D55]">
              <span className="text-white font-bold text-lg">V</span>
            </div>
            <span className="font-bold text-xl text-foreground">VideoPrompt</span>
          </a>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="/" 
            className="text-foreground hover:text-[#FF2D55] transition-colors font-medium"
          >
            Home
          </a>
          <a 
            href="/community" 
            className="text-foreground hover:text-[#FF2D55] transition-colors font-medium"
          >
            Community
          </a>
          <a 
            href="/pricing" 
            className="text-foreground hover:text-[#FF2D55] transition-colors font-medium"
          >
            Pricing
          </a>
          <a 
            href="/blog" 
            className="text-foreground hover:text-[#FF2D55] transition-colors font-medium"
          >
            Blog
          </a>
        </nav>
        
        <div className="flex items-center gap-6">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-border bg-transparent hover:bg-muted/50 w-10 h-10"
            onClick={() => {
              document.documentElement.classList.toggle('dark');
            }}
          >
            <MdLightMode className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <MdDarkMode className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>
          
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="rounded-3xl border-border bg-transparent hover:bg-muted/50 text-foreground"
            >
              Register
            </Button>
            <Button
              className="rounded-3xl bg-[#FF2D55] hover:bg-[#FF2D55]/90 text-white"
            >
              Sign in
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};