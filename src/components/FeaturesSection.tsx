import { Card } from "@/components/ui/card";
import { Code, Shield, Zap, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Custom Development",
    description: "Every solution is built specifically for your unique business requirements and challenges"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security and data protection with full compliance certifications"
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized performance with response times measured in milliseconds"
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock technical support and maintenance for all solutions"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-24 px-4 relative bg-card/30">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Why Choose Meem AI
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Industry-leading AI technology with unmatched customization and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 text-center space-y-4"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-primary p-3 shadow-glow">
                <feature.icon className="w-full h-full text-background" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
