import { Card } from "@/components/ui/card";

/* Solutions list removed — showing Meem Ai branches instead */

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

        {/* Branches section */}
        <div className="max-w-3xl mx-auto space-y-6">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 border-border transition-all duration-500">
            <h3 className="text-2xl font-bold text-foreground">Meem Ai Health</h3>
            <p className="mt-3 text-muted-foreground">Meem Ai Health focuses on supporting the healthcare sector and partners with medical organizations to improve care delivery and outcomes. We collaborate closely with clinicians and stakeholders while maintaining privacy and safety.</p>
          </Card>

          <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 border-border transition-all duration-500">
            <h3 className="text-2xl font-bold text-foreground">Meem Ai Special</h3>
            <p className="mt-3 text-muted-foreground">Meem Ai Special focuses on people with disabilities and accessibility needs, building empathetic and inclusive solutions tailored to improve everyday experiences and independence.</p>
          </Card>

        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
