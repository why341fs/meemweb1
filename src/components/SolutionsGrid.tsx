import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SolutionsGrid = () => {
  const { t } = useTranslation();
  return (
    <section className="py-32 px-4 relative">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-20"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-20 space-y-6">
          <div className="inline-block border-l-2 border-r-2 border-primary/50 px-6 py-2 font-mono text-primary text-sm uppercase tracking-widest">
            {t("home.systemModules")}
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-foreground uppercase tracking-tight">
            {t("home.aiSolutions")}
          </h2>
          <div className="flex items-center justify-center gap-4 text-muted-foreground font-mono text-sm">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-primary"></div>
            <span>{t("home.advancedIntelligence")}</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-primary"></div>
          </div>
        </div>

        {/* Branches section */}
        <div className="max-w-3xl mx-auto space-y-6">
          <Link to="/systems/health" className="block">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 border-border transition-all duration-500 hover:border-primary/50 hover:bg-card/70">
              <h3 className="text-2xl font-bold text-foreground">{t("home.meemHealth")}</h3>
              <p className="mt-3 text-muted-foreground">{t("home.meemHealthShortDesc")}</p>
            </Card>
          </Link>

          <Link to="/systems/special" className="block">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-2 border-border transition-all duration-500 hover:border-accent/50 hover:bg-card/70">
              <h3 className="text-2xl font-bold text-foreground">{t("home.meemSpecial")}</h3>
              <p className="mt-3 text-muted-foreground">{t("home.meemSpecialShortDesc")}</p>
            </Card>
          </Link>

        </div>
      </div>
    </section>
  );
};

export default SolutionsGrid;
