import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();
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
              {t("footer.tagline")}
            </p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary animate-pulse"></div>
              <div className="w-2 h-2 bg-accent animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-secondary animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>

          {/* Modules */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-primary/30 pb-2">{t("footer.modules")}</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="custom-llm">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>{t("footer.customLlm")}</Link></AccordionTrigger>
                  <AccordionContent>{t("footer.customLlmDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="voice-agents">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>{t("footer.voiceAgents")}</Link></AccordionTrigger>
                  <AccordionContent>{t("footer.voiceAgentsDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="medical-ai">
                  <AccordionTrigger className="font-mono"><Link to="/systems" onClick={(e)=>e.stopPropagation()}>{t("footer.medicalAi")}</Link></AccordionTrigger>
                  <AccordionContent>{t("footer.medicalAiDesc")}</AccordionContent>
                </AccordionItem>

              </Accordion>
            </div>
          </div>

          {/* Core */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-accent/30 pb-2">{t("footer.core")}</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="about">
                  <AccordionTrigger className="font-mono"><Link to="/about" onClick={(e)=>e.stopPropagation()}>{t("footer.about")}</Link></AccordionTrigger>
                  <AccordionContent>{t("footer.aboutDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="careers">
                  <AccordionTrigger className="font-mono">{t("footer.careers")}</AccordionTrigger>
                  <AccordionContent>{t("footer.careersDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="research">
                  <AccordionTrigger className="font-mono">{t("footer.research")}</AccordionTrigger>
                  <AccordionContent>{t("footer.researchDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="contact">
                  <AccordionTrigger className="font-mono"><Link to="/contact" onClick={(e)=>e.stopPropagation()}>{t("footer.contact")}</Link></AccordionTrigger>
                  <AccordionContent>{t("footer.contactDesc")}</AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-secondary/30 pb-2">{t("footer.legal")}</h4>
            <div className="text-sm text-muted-foreground">
              <Accordion type="single" collapsible className="space-y-2">
                <AccordionItem value="privacy">
                  <AccordionTrigger className="font-mono">{t("footer.privacy")}</AccordionTrigger>
                  <AccordionContent>{t("footer.privacyDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="terms">
                  <AccordionTrigger className="font-mono">{t("footer.terms")}</AccordionTrigger>
                  <AccordionContent>{t("footer.termsDesc")}</AccordionContent>
                </AccordionItem>

                <AccordionItem value="security">
                  <AccordionTrigger className="font-mono">{t("footer.security")}</AccordionTrigger>
                  <AccordionContent>{t("footer.securityDesc")}</AccordionContent>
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
            <span className="ml-2">{t("footer.copyright")}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <div className="w-2 h-2 bg-primary animate-pulse"></div>
            <span className="text-primary uppercase tracking-wider">{t("footer.systemOnline")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
