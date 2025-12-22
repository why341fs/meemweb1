import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative py-16 px-4 border-t-2 border-primary/30 bg-card/20 overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div>
                <span className="text-2xl font-extrabold font-sans tracking-tight text-primary">Meem</span>
                <span className="text-2xl font-extrabold font-sans tracking-tight text-white ml-1">Ai</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-light">
              Next-generation AI solutions for the future of intelligence
            </p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary animate-pulse"></div>
              <div className="w-2 h-2 bg-accent animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-secondary animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>

          {/* Modules */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-primary/30 pb-2">Modules</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="custom-llm">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>Custom LLM</Link></AccordionTrigger>
                  <AccordionContent>Proprietary language models tuned to your domain and infrastructure to power secure and efficient applications.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="voice-agents">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>Voice Agents</Link></AccordionTrigger>
                  <AccordionContent>Voice-enabled assistants and telephony integrations for natural, reliable interactions at scale.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="medical-ai">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>Medical AI</Link></AccordionTrigger>
                  <AccordionContent>Clinical-grade tools designed to assist workflows and improve documentation, prioritizing privacy and safety.</AccordionContent>
                </AccordionItem>

              </Accordion>
            </div>
          </div>

          {/* Core */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-accent/30 pb-2">Core</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="about">
                  <AccordionTrigger className="font-mono"><Link to="/about" onClick={(e)=>e.stopPropagation()}>About</Link></AccordionTrigger>
                  <AccordionContent>Learn about our mission, team, and approach to building ethical AI that drives impact.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="careers">
                  <AccordionTrigger className="font-mono">Careers</AccordionTrigger>
                  <AccordionContent>Opportunities to join our engineering, research, and product teams in building inclusive AI solutions.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="research">
                  <AccordionTrigger className="font-mono">Research</AccordionTrigger>
                  <AccordionContent>Our published work and collaborations that advance safe and practical AI systems.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="contact">
                  <AccordionTrigger className="font-mono"><Link to="/contact" onClick={(e)=>e.stopPropagation()}>Contact</Link></AccordionTrigger>
                  <AccordionContent>Get in touch to discuss partnerships, demos, or accessibility and healthcare initiatives.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-secondary/30 pb-2">Legal</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="privacy">
                  <AccordionTrigger className="font-mono">Privacy</AccordionTrigger>
                  <AccordionContent>Details on data handling, privacy practices, and compliance measures.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="terms">
                  <AccordionTrigger className="font-mono">Terms</AccordionTrigger>
                  <AccordionContent>Legal terms governing the use of our services and platforms.</AccordionContent>
                </AccordionItem>

                <AccordionItem value="security">
                  <AccordionTrigger className="font-mono">Security</AccordionTrigger>
                  <AccordionContent>Information about our security posture and best practices to protect customer data.</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-primary/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground font-mono">
            <span className="text-primary">©</span> {new Date().getFullYear()} Meem Ai
            <span className="text-primary ml-2">•</span>
            <span className="ml-2">ALL RIGHTS RESERVED</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <div className="w-2 h-2 bg-primary animate-pulse"></div>
            <span className="text-primary uppercase tracking-wider">System Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
