import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-pattern opacity-20 z-[1]"></div>
      
      {/* Gradient mesh background */}
      <div className="absolute inset-0 z-[2] opacity-30" style={{ background: 'var(--gradient-mesh)' }}></div>

      {/* Scanning line effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[3]">
        <div className="scan-line absolute w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-30"></div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[3]">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 border border-primary/20 rotate-45 float"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 border border-secondary/20 rotate-12 float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/3 w-32 h-32 border border-accent/20 -rotate-45 float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Holographic corners */}
      <div className="absolute top-8 left-8 w-24 h-24 border-l-2 border-t-2 border-primary opacity-50 z-[3]"></div>
      <div className="absolute top-8 right-8 w-24 h-24 border-r-2 border-t-2 border-accent opacity-50 z-[3]"></div>
      <div className="absolute bottom-8 left-8 w-24 h-24 border-l-2 border-b-2 border-secondary opacity-50 z-[3]"></div>
      <div className="absolute bottom-8 right-8 w-24 h-24 border-r-2 border-b-2 border-primary opacity-50 z-[3]"></div>

      <div className="container mx-auto px-4 relative z-10 pointer-events-none">
        <div className="max-w-5xl mx-auto text-center space-y-10 pointer-events-auto">
          {/* Holographic badge */}
          <div className="inline-flex items-center gap-2 px-6 py-2 border border-primary/30 bg-primary/5 backdrop-blur-sm relative group">
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-mono text-primary uppercase tracking-wider">Next-Gen AI Architecture</span>
            <div className="absolute -top-px -right-px w-2 h-2 bg-primary animate-ping"></div>
          </div>

          {/* Main heading with glitch effect */}
          <div className="space-y-4">
            <h1 className="text-7xl md:text-9xl font-black leading-none tracking-tighter">
              <span className="text-glow text-primary block mb-4">
                MEEM AI
              </span>
              <span className="text-foreground/90 text-5xl md:text-7xl block font-light">
                CUSTOM AI SOLUTIONS
              </span>
            </h1>
          </div>

          {/* Glowing description */}
          <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto leading-relaxed">
            Pioneering the future of artificial intelligence with{" "}
            <span className="text-primary text-glow">cutting-edge technology</span>
            {" "}and{" "}
            <span className="text-accent text-glow-pink">revolutionary solutions</span>
          </p>

          {/* CTA Buttons with neon effect */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button 
              size="lg" 
              className="relative group bg-primary text-primary-foreground hover:bg-primary/90 font-mono uppercase tracking-wider px-8 py-6 text-lg border-2 border-primary shadow-neon hover:shadow-neon transition-all duration-300 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Initialize System
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-primary opacity-0 group-hover:opacity-30 transition-opacity animate-pulse"></div>
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent/10 font-mono uppercase tracking-wider px-8 py-6 text-lg shadow-neon-pink hover:shadow-neon-pink transition-all duration-300"
            >
              Access Terminal
            </Button>
          </div>

          {/* Holographic data displays */}
          <div className="grid grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
            {[
              { value: "12+", label: "AI MODULES", color: "primary" },
              { value: "∞", label: "POSSIBILITIES", color: "secondary" },
              { value: "24/7", label: "ACTIVE", color: "accent" }
            ].map((stat, i) => (
              <div key={i} className="relative group">
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity blur-xl"></div>
                <div className={`border-2 border-${stat.color}/30 bg-${stat.color}/5 p-6 backdrop-blur-sm relative overflow-hidden`}>
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
                  <div className={`text-4xl font-black text-${stat.color} text-glow mb-2 font-mono`}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-widest font-mono">
                    {stat.label}
                  </div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 bg-primary"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spline 3D Animation - Interactive Layer */}
      <div className="absolute inset-0 z-50 opacity-80">
        <Spline scene="https://prod.spline.design/XatbZv7v31a1DoUH/scene.splinecode" />
      </div>
    </section>
  );
};

export default Hero;
