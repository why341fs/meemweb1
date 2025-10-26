import { Card } from "@/components/ui/card";
import { 
  Brain, 
  Video, 
  Globe, 
  Workflow, 
  Hand, 
  Phone, 
  MessageSquare, 
  Languages,
  Navigation,
  FileText,
  Stethoscope,
  Scan
} from "lucide-react";

const solutions = [
  {
    icon: Brain,
    title: "CUSTOM LLM",
    code: "LLM-001",
    description: "Proprietary language models engineered for your infrastructure",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Video,
    title: "FACETIME AGENT",
    code: "VID-002",
    description: "Real-time AI communication with voice and video synthesis",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Globe,
    title: "BROWSER AI",
    code: "BOT-003",
    description: "Autonomous web navigation and interaction agent",
    gradient: "from-accent to-primary"
  },
  {
    icon: Workflow,
    title: "MEEM WORKFLOW",
    code: "WFL-004",
    description: "Enterprise-grade process automation framework",
    gradient: "from-primary to-accent"
  },
  {
    icon: Hand,
    title: "SIGN LANGUAGE",
    code: "SGN-005",
    description: "Neural sign language recognition and translation",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Phone,
    title: "PHONE AGENT",
    code: "TEL-006",
    description: "Voice-enabled AI for telecommunications systems",
    gradient: "from-accent to-secondary"
  },
  {
    icon: MessageSquare,
    title: "SOCIAL MATRIX",
    code: "SOC-007",
    description: "Unified social media management and response AI",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Languages,
    title: "BAHRAINI GPT",
    code: "LNG-008",
    description: "Dialectal Arabic language processing system",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Navigation,
    title: "AR NAVIGATION",
    code: "NAV-009",
    description: "Augmented reality wayfinding technology",
    gradient: "from-accent to-primary"
  },
  {
    icon: FileText,
    title: "MED REPORTS",
    code: "DOC-010",
    description: "Automated medical documentation generation",
    gradient: "from-primary to-accent"
  },
  {
    icon: Scan,
    title: "RADIOLOGY AI",
    code: "RAD-011",
    description: "Deep learning diagnostic imaging analysis",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Stethoscope,
    title: "MEDICAL SUITE",
    code: "MED-012",
    description: "Comprehensive healthcare intelligence platform",
    gradient: "from-accent to-secondary"
  }
];

const SolutionsGrid = () => {
  return (
    <section className="py-32 px-4 relative">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block border-l-2 border-r-2 border-primary/50 px-6 py-2 font-mono text-primary text-sm uppercase tracking-widest">
            System Modules
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tight">
            AI <span className="text-primary text-glow">SOLUTIONS</span>
          </h2>
          <div className="flex items-center justify-center gap-4 text-muted-foreground font-mono text-sm">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary"></div>
            <span>ADVANCED INTELLIGENCE SYSTEMS</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </div>

        {/* Solutions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card 
              key={index}
              className="group relative p-8 bg-card/50 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-500 cursor-pointer overflow-hidden"
            >
              {/* Corner decorations */}
              <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2 border-primary/30 group-hover:border-primary transition-colors"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2 border-accent/30 group-hover:border-accent transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2 border-secondary/30 group-hover:border-secondary transition-colors"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2 border-primary/30 group-hover:border-primary transition-colors"></div>

              {/* Scan line effect */}
              <div className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-700">
                <div className="h-px w-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
              </div>

              {/* Glow effect on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              <div className="relative z-10 space-y-6">
                {/* Module code */}
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">{solution.code}</span>
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                </div>

                {/* Icon */}
                <div className={`w-16 h-16 border-2 border-primary/30 bg-gradient-to-br ${solution.gradient} p-3 group-hover:border-primary transition-colors relative`}>
                  <solution.icon className="w-full h-full text-foreground" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-primary"></div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-black text-foreground group-hover:text-primary transition-colors uppercase tracking-wide font-mono">
                    {solution.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {solution.description}
                  </p>
                </div>

                {/* Status indicator */}
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
                  <span>OPERATIONAL</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
