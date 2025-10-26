import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 blur-3xl"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how our AI solutions can drive innovation and growth for your organization
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300 group"
            >
              Schedule a Demo
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-primary/30 hover:bg-primary/10"
            >
              <Mail className="mr-2 w-4 h-4" />
              Contact Sales
            </Button>
          </div>

          {/* Contact info */}
          <div className="pt-8 text-muted-foreground">
            <p className="text-sm">
              Or email us directly at{" "}
              <a href="mailto:info@meemai.ai" className="text-primary hover:text-accent transition-colors">
                info@meemai.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
