import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Video, Users, BookOpen, Gamepad2, Music, Coffee } from "lucide-react";

const examples = [
  {
    icon: Video,
    title: "Tutorial Videos",
    description: "Step-by-step guides and how-to content",
    prompt: "Create a tutorial video about learning to code for beginners"
  },
  {
    icon: Users,
    title: "Social Content",
    description: "Engaging videos for social media platforms",
    prompt: "Generate viral TikTok video ideas about daily productivity tips"
  },
  {
    icon: BookOpen,
    title: "Educational",
    description: "Informative content that teaches and inspires",
    prompt: "Explain complex scientific concepts in simple 2-minute videos"
  },
  {
    icon: Gamepad2,
    title: "Entertainment",
    description: "Fun and engaging content for audiences",
    prompt: "Create entertaining gaming content ideas for YouTube"
  },
  {
    icon: Music,
    title: "Creative Arts",
    description: "Artistic and creative video concepts",
    prompt: "Develop music video concepts for indie artists"
  },
  {
    icon: Coffee,
    title: "Lifestyle",
    description: "Day-in-the-life and lifestyle content",
    prompt: "Create cozy morning routine video ideas for lifestyle vloggers"
  }
];

interface ExampleIdeasProps {
  onSelectExample: (prompt: string) => void;
}

export const ExampleIdeas = ({ onSelectExample }: ExampleIdeasProps) => {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">
          Get Started with These Ideas
        </h2>
        <p className="text-muted-foreground">
          Click any example to try it out, or create your own unique prompt
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {examples.map((example) => {
          const IconComponent = example.icon;
          return (
            <Card
              key={example.title}
              className="p-4 hover:shadow-elegant transition-all duration-300 border border-border hover:border-primary/20 cursor-pointer group"
              onClick={() => onSelectExample(example.prompt)}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground mb-1 group-hover:text-primary transition-colors">
                    {example.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {example.description}
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-6 px-2 text-xs font-medium text-primary hover:text-primary-foreground hover:bg-primary transition-colors"
                  >
                    Try this →
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};