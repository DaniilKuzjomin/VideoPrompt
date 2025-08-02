import { PromptInput } from "@/components/prompt";
import { Sparkles, Zap } from "lucide-react";

const Index = () => {

  return (
    <div className="bg-gradient-hero flex flex-col h-full">
      <div className="max-w-[1340px] mx-auto w-full flex flex-col h-full">
        {/* Hero Section */}
        <section className="flex w-full flex-col items-center justify-center py-[15vh] px-4 flex-1">
          <div className="text-center mb-12 max-w-4xl">
            <div className="flex items-center justify-center gap-2 mb-6">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground">
                Video Ideas AI
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
              Generate unlimited creative video concepts with AI.
              <br />
              <span className="text-foreground font-medium">From tutorials to viral content.</span>
            </p>
            
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">AI-Powered</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                <Zap className="h-4 w-4" />
                <span className="text-sm font-medium">Instant Ideas</span>
              </div>
            </div>
          </div>

          {/* Prompt Input Section */}
          <div className="prompt-input-section w-full px-4">
            <PromptInput />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
