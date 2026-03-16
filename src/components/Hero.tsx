import Spline from '@splinetool/react-spline';
import { useTranslation } from "react-i18next";

const Hero = () => {
  const { t } = useTranslation();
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
        <div className="max-w-5xl mx-auto text-center space-y-6 pointer-events-auto">
          <h1 className="text-4xl md:text-6xl font-black text-foreground uppercase tracking-tight">
            {t("home.heroTitle")}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {t("home.heroSubtitle")}
          </p>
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
