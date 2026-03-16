import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Server, Database, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Systems = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navbar />

      {/* Hero */}
      <header className="pt-12 pb-8 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">{t("systems.title")}</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{t("systems.subtitle")}</p>
        </div>
      </header>

      {/* Branch Cards */}
      <section className="px-4 pb-12">
        <div className="container mx-auto grid gap-8 md:grid-cols-2 items-stretch">
          <div className="p-8 rounded-lg bg-card/60 border border-border shadow-sm h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold">{t("systems.meemHealth")}</h2>
              <p className="mt-2 text-muted-foreground">{t("systems.meemHealthDesc")}</p>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/contact" className="inline-block px-5 py-2 bg-primary text-white rounded">{t("systems.contactSales")}</Link>
              <Link to="/systems/health" className="inline-block px-5 py-2 border border-primary text-primary rounded">{t("systems.learnMore")}</Link>
            </div>
          </div>

          <div className="p-8 rounded-lg bg-card/60 border border-border shadow-sm h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold">{t("systems.meemSpecial")}</h2>
              <p className="mt-2 text-muted-foreground">{t("systems.meemSpecialDesc")}</p>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/contact" className="inline-block px-5 py-2 bg-primary text-white rounded">{t("systems.contactUs")}</Link>
              <Link to="/systems/special" className="inline-block px-5 py-2 border border-accent text-accent rounded">{t("systems.readMore")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Systems Grid */}
      <section id="features" className="px-4 pb-16">
        <div className="container mx-auto">
          <h3 className="text-2xl font-bold mb-6">{t("systems.coreSystems")}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-lg bg-card/50 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-primary/10"><Server className="w-6 h-6 text-primary" /></div>
                <div>
                  <strong className="block">Custom LLM</strong>
                  <span className="text-sm text-muted-foreground">Private, tuned language models for your domain.</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-card/50 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-accent/10"><Phone className="w-6 h-6 text-accent" /></div>
                <div>
                  <strong className="block">Voice & Video</strong>
                  <span className="text-sm text-muted-foreground">Conversational agents across channels and real-time video analysis.</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-lg bg-card/50 border border-border">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded bg-secondary/10"><Database className="w-6 h-6 text-secondary" /></div>
                <div>
                  <strong className="block">Medical AI</strong>
                  <span className="text-sm text-muted-foreground">Clinical workflows, reporting, and imaging support with explainability.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">{t("systems.pilotCta")}</h3>
          <p className="text-muted-foreground mb-6">{t("systems.pilotDesc")}</p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="inline-block px-6 py-3 bg-primary text-white rounded">{t("systems.requestPilot")}</Link>
            <a href="mailto:meemaitech@gmail.com" className="inline-block px-6 py-3 border border-primary text-primary rounded">{t("systems.emailUs")}</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Systems;