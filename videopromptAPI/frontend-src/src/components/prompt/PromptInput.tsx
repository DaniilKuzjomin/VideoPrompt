import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp } from "lucide-react";

export const PromptInput = () => {
  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      // Handle the prompt submission here
      console.log("Generating video idea for:", prompt);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form 
        onSubmit={handleSubmit}
        className="group flex flex-col gap-3 p-4 w-full rounded-3xl border border-border bg-card text-base shadow-input transition-all duration-300 ease-in-out focus-within:border-primary/20 hover:border-border/80 focus-within:hover:border-primary/20 focus-within:shadow-elegant"
      >
        <div className="relative flex flex-1 items-center">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe your video concept or ask for creative ideas..."
            className="flex w-full resize-none text-[16px] leading-relaxed md:text-base focus-visible:ring-0 focus-visible:ring-offset-0 max-h-[200px] min-h-[80px] bg-transparent border-0 focus:bg-transparent flex-1 placeholder:text-muted-foreground/70"
            maxLength={1000}
          />
        </div>
        
        <div className="flex gap-2 items-center justify-end">
          <Button
            type="submit"
            disabled={!prompt.trim()}
            className="h-8 w-8 p-0 rounded-full bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <ArrowUp className="h-4 w-4 text-primary-foreground" />
          </Button>
        </div>
      </form>
    </div>
  );
};