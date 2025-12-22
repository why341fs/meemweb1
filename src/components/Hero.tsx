import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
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
              asChild
              className="border-2 border-accent text-accent hover:bg-accent/10 font-mono uppercase tracking-wider px-8 py-6 text-lg shadow-neon-pink hover:shadow-neon-pink transition-all duration-300"
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Spline 3D Animation - interactive background */}
      <div className="absolute inset-0 z-10 opacity-80 pointer-events-auto">
        <Spline scene="https://prod.spline.design/XatbZv7v31a1DoUH/scene.splinecode" />
      </div>
    </section>
  );
};

export default Hero;
