import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "@/components/ui/sheet";
import { useTranslation } from "react-i18next";

const Navbar = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] pointer-events-auto bg-card/95 shadow-md border-b border-primary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div>
              <span className="text-2xl font-extrabold font-sans tracking-tight text-primary">Meem</span>
              <span className="text-2xl font-extrabold font-sans tracking-tight text-white ml-1">Ai</span>
            </div>
          </a>

          {/* Desktop Navigation - gap-8 for consistent spacing in LTR and RTL */}
          <div className="hidden md:flex items-center gap-8 flex-shrink-0">
            <Link to="/about" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider whitespace-nowrap">
              {t("nav.about")}
            </Link>
            <Link to="/systems" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider whitespace-nowrap">
              {t("nav.systems")}
            </Link>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider whitespace-nowrap">
              {t("nav.contact")}
            </Link>
            <button
              type="button"
              onClick={() => i18n.changeLanguage(isAr ? "en" : "ar")}
              className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider whitespace-nowrap"
              aria-label={t("nav.lang")}
            >
              {isAr ? "EN" : "عربي"}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="border border-primary/30 hover:bg-primary/10">
                  <Menu className="w-6 h-6 text-primary" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[18rem]">
                <nav className="flex flex-col space-y-4">
                  <SheetClose asChild>
                    <Link to="/about" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
                      {t("nav.about")}
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/systems" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
                      {t("nav.systems")}
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
                      {t("nav.contact")}
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <button type="button" onClick={() => i18n.changeLanguage(isAr ? "en" : "ar")} className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider w-full text-left">
                      {isAr ? "EN" : "عربي"}
                    </button>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      
      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
    </nav>
  );
};

export default Navbar;
