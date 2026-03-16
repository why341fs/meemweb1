import { Button } from "@/components/ui/button";
import { Terminal, Zap } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-32 px-4 relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      
      {/* Glowing orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Main container with holographic effect */}
          <div className="relative border-2 border-primary/30 bg-card/30 backdrop-blur-xl p-16 overflow-hidden">
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-primary"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-r-4 border-t-4 border-accent"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-4 border-b-4 border-secondary"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-primary"></div>

            {/* Scan lines */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent to-transparent"></div>

            <div className="relative space-y-10 text-center">
              {/* Status indicator */}
              <div className="flex items-center justify-center gap-3 text-primary font-mono text-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary animate-pulse"></div>
                  <div className="w-2 h-2 bg-accent animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-secondary animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
                <span className="uppercase tracking-widest">System Ready</span>
              </div>

              {/* Title */}
              <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase leading-tight">
                READY TO <span className="text-primary text-glow">DEPLOY</span>?
              </h2>

              {/* Description */}
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
                Initialize your AI transformation protocol. Our systems are standing by to revolutionize your operations.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
                <Button 
                  size="lg" 
                  className="relative group bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase tracking-wider px-10 py-6 text-lg border-2 border-primary shadow-neon hover:shadow-neon transition-all duration-300 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <Terminal className="w-5 h-5" />
                    Launch Demo
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-30 transition-opacity"></div>
                </Button>
                
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-2 border-accent text-accent hover:bg-accent/10 font-mono uppercase tracking-wider px-10 py-6 text-lg shadow-neon-pink hover:shadow-neon-pink transition-all duration-300"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Contact Core
                </Button>
              </div>

              {/* Connection info */}
              <div className="pt-12 space-y-4">
                <div className="flex items-center justify-center gap-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                  <div className="h-px w-12 bg-primary/30"></div>
                  <span>Secure Channel</span>
                  <div className="h-px w-12 bg-primary/30"></div>
                </div>
                <p className="text-sm font-mono">
                  <span className="text-primary">://</span>
                  <a href="mailto:meemaitech@gmail.com" className="text-accent hover:text-primary transition-colors">
                    meemaitech@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
