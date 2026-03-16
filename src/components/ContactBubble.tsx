import * as React from "react";
import { useTranslation } from "react-i18next";
import { Mail, Phone, X, MessageSquare, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const EMAIL = "meemaitech@gmail.com";
const SUPPORT_EMAIL = "meemai.support@gmail.com";
const PHONE = "38900229";

const ContactBubble: React.FC = () => {
  const [open, setOpen] = React.useState(false);
  const { t } = useTranslation();

  return (
    <div className="fixed bottom-6 right-6 z-[1200]">
      <div className="flex flex-col items-end space-y-3">
        {open && (
          <div className="flex flex-col items-end space-y-2 mb-2">
            <a href={`mailto:${EMAIL}`} className="inline-flex">
              <Button variant="ghost" className="bg-card/80 border border-primary/20 hover:bg-primary/10 px-4 py-2 rounded-full shadow-md">
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm font-mono">{t("bubble.email")}</span>
              </Button>
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex">
              <Button variant="ghost" className="bg-card/80 border border-primary/20 hover:bg-primary/10 px-4 py-2 rounded-full shadow-md">
                <Mail className="w-4 h-4 mr-2" />
                <span className="text-sm font-mono">{t("bubble.support")}</span>
              </Button>
            </a>
            <a href={`tel:${PHONE}`} className="inline-flex">
              <Button variant="ghost" className="bg-card/80 border border-primary/20 hover:bg-primary/10 px-4 py-2 rounded-full shadow-md">
                <Phone className="w-4 h-4 mr-2" />
                <span className="text-sm font-mono">{t("bubble.call")}</span>
              </Button>
            </a>
            <a href="https://www.instagram.com/meem.ai_/" target="_blank" rel="noopener noreferrer" className="inline-flex">
              <Button variant="ghost" className="bg-card/80 border border-primary/20 hover:bg-primary/10 px-4 py-2 rounded-full shadow-md">
                <Instagram className="w-4 h-4 mr-2" />
                <span className="text-sm font-mono">{t("bubble.instagram")}</span>
              </Button>
            </a>
          </div>
        )}

        <Button
          onClick={() => setOpen((s) => !s)}
          aria-label="Open contact"
          size="icon"
          className="h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center"
        >
          {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
        </Button>
      </div>
    </div>
  );
};

export default ContactBubble;
