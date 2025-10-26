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
    title: "Custom LLM/GPT",
    description: "Your own large language model tailored to your business needs",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Video,
    title: "FaceTime Agent",
    description: "AI-powered voice and video chat agents for real-time interactions",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Globe,
    title: "Browser Automation",
    description: "Intelligent agent that can navigate and interact with any website",
    gradient: "from-accent to-primary"
  },
  {
    icon: Workflow,
    title: "Meem Workflow",
    description: "Price-advantaged workflow automation solutions",
    gradient: "from-primary to-accent"
  },
  {
    icon: Hand,
    title: "Sign Language Agent",
    description: "Real-time sign language recognition and translation",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Phone,
    title: "Phone Agent",
    description: "Intelligent voice assistant for automated phone interactions",
    gradient: "from-accent to-secondary"
  },
  {
    icon: MessageSquare,
    title: "Social Media Dashboard",
    description: "Customer service automation for all social platforms",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Languages,
    title: "Bahraini GPT",
    description: "Specialized language model for Bahraini Arabic dialect",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Navigation,
    title: "AR Wayfinding",
    description: "Augmented reality navigation for shopping malls",
    gradient: "from-accent to-primary"
  },
  {
    icon: FileText,
    title: "Medical Report Generator",
    description: "Automated medical documentation and report generation",
    gradient: "from-primary to-accent"
  },
  {
    icon: Scan,
    title: "Radiology Diagnosis",
    description: "AI-powered X-ray and MRI analysis and diagnosis",
    gradient: "from-secondary to-primary"
  },
  {
    icon: Stethoscope,
    title: "Medical Services Suite",
    description: "Complete healthcare AI solutions package",
    gradient: "from-accent to-secondary"
  }
];

const SolutionsGrid = () => {
  return (
    <section className="py-24 px-4 relative">
      <div className="container mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Our AI Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive suite of artificial intelligence services designed to transform your business
          </p>
        </div>

        {/* Solutions grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card 
              key={index}
              className="group relative p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card hover:-translate-y-1 cursor-pointer overflow-hidden"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              <div className="relative z-10 space-y-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${solution.gradient} p-2.5 shadow-glow`}>
                  <solution.icon className="w-full h-full text-background" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {solution.description}
                  </p>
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
