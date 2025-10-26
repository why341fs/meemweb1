import { Code, Shield, Zap, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "CUSTOM BUILT",
    code: "DEV",
    description: "Engineered from the ground up for your specific requirements"
  },
  {
    icon: Shield,
    title: "MILITARY GRADE",
    code: "SEC",
    description: "Fortress-level encryption and security protocols"
  },
  {
    icon: Zap,
    title: "QUANTUM SPEED",
    code: "SPD",
    description: "Microsecond response times with neural optimization"
  },
  {
    icon: HeadphonesIcon,
    title: "ALWAYS ONLINE",
    code: "SUP",
    description: "24/7 monitoring and instant response deployment"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block border border-primary/30 px-8 py-3 font-mono text-primary text-sm uppercase tracking-widest bg-primary/5">
            System Advantages
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tight">
            WHY <span className="text-accent text-glow-pink">MEEM</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="relative group"
            >
              {/* Outer glow container */}
              <div className="absolute -inset-1 bg-gradient-primary opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500"></div>
              
              {/* Card */}
              <div className="relative h-full p-8 bg-card/50 backdrop-blur-sm border-2 border-border group-hover:border-primary/50 transition-all duration-500">
                {/* Corner markers */}
                <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-primary"></div>
                <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-primary"></div>
                <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-primary"></div>
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-primary"></div>

                <div className="space-y-6">
                  {/* Module code */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-accent uppercase">{feature.code}</span>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-primary"></div>
                      <div className="w-1 h-1 bg-accent"></div>
                      <div className="w-1 h-1 bg-secondary"></div>
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="relative w-20 h-20 mx-auto">
                    <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-xl group-hover:opacity-40 transition-opacity"></div>
                    <div className="relative w-full h-full border-2 border-primary/50 bg-primary/5 p-4 pulse-glow">
                      <feature.icon className="w-full h-full text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center space-y-3">
                    <h3 className="text-xl font-black text-foreground uppercase tracking-wide font-mono">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>

                  {/* Progress bar */}
                  <div className="h-px bg-border relative overflow-hidden">
                    <div className="absolute inset-0 bg-primary translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-1000"></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
