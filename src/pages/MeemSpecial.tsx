import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LanguagesGlobe from "@/components/LanguagesGlobe";
import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Check,
  Cloud,
  Server,
  Hand,
  Type,
  Languages,
  BookOpen,
  Heart,
  Zap,
  Shield,
  UserCircle2,
  Sparkles,
} from "lucide-react";

const tiers = [
  {
    name: "Starter",
    description: "One sign language, core vocabulary",
    languages: "1 sign language",
    vocabulary: "Core word set (e.g. me, my, I, everyday phrases)",
    features: [
      "1 sign language (e.g. ASL, BSL)",
      "Pre-built core vocabulary",
      "Signed-to-text (sign to text) with core words",
      "Text-to-sign for core vocabulary",
      "Cloud-based",
      "Email support",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    description: "Multiple languages, words you want",
    languages: "Up to 5 sign languages",
    vocabulary: "Custom vocabulary — the words you want",
    features: [
      "Up to 5 sign languages",
      "Custom vocabulary — choose the words you need",
      "Signed-to-text with your chosen words",
      "Text-to-sign with custom vocabulary",
      "Cloud or on‑premise",
      "Priority support",
      "Vocabulary updates on request",
      "Custom avatar — paid add-on available",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "Unlimited languages and vocabulary",
    languages: "Unlimited sign languages",
    vocabulary: "Unlimited custom words & phrases",
    features: [
      "Unlimited sign languages",
      "Unlimited custom vocabulary & phrases",
      "Full signed-to-text (any words you want)",
      "Full text-to-sign (any words you want)",
      "Cloud, on‑premise, or offline",
      "API & integrations",
      "24/7 support",
      "Dedicated vocabulary & language support",
      "Custom avatar — paid add-on available",
    ],
    highlighted: false,
  },
];

const comparisonRows = [
  { feature: "Signed-to-text (sign to text)", starter: true, professional: true, enterprise: true },
  { feature: "Text-to-sign", starter: true, professional: true, enterprise: true },
  { feature: "Core vocabulary only", starter: true, professional: false, enterprise: false },
  { feature: "Custom vocabulary (words you want)", starter: false, professional: true, enterprise: true },
  { feature: "Multiple sign languages", starter: false, professional: true, enterprise: true },
  { feature: "Unlimited languages & vocabulary", starter: false, professional: false, enterprise: true },
  { feature: "Offline deployment", starter: false, professional: false, enterprise: true },
  { feature: "API & integrations", starter: false, professional: false, enterprise: true },
  { feature: "Custom avatar (choose who signs — paid add-on)", starter: false, professional: true, enterprise: true },
];

const MeemSpecial = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 pt-20">
      <Navbar />

      {/* Hero — editorial */}
      <header className="border-b border-stone-200/80 bg-white">
        <div className="container mx-auto px-4 py-14 md:py-18 text-center">
          <p className="text-[0.75rem] uppercase tracking-[0.2em] text-stone-500 mb-3">
            {t("meemSpecial.badge")}
          </p>
          <h1 className="text-3xl md:text-[2.75rem] font-semibold text-stone-900 tracking-tight max-w-2xl mx-auto leading-[1.2]">
            {t("meemSpecial.title")}
          </h1>
          <p className="mt-4 text-stone-600 max-w-xl mx-auto text-[0.9375rem] leading-relaxed">
            {t("meemSpecial.subtitle")}
          </p>
        </div>
      </header>

      {/* YouTube: AI avatar sign language — video only */}
      <section className="border-b border-stone-200/80 bg-stone-50 py-8 md:py-12">
        <div className="container mx-auto px-4 flex justify-center">
          <div className="w-full max-w-3xl aspect-video rounded-lg overflow-hidden shadow-md">
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/piIEmn-OjcA?si=8YoPUmh9uZYFmSpE"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full block"
            />
          </div>
        </div>
      </section>

      {/* Globe — many languages */}
      <LanguagesGlobe />

      {/* Signed-to-text + Words you want */}
      <section className="border-b border-stone-200/80 bg-white scroll-mt-20">
        <div className="container mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-stone-900 text-center mb-2 animate-fade-up" style={{ animationDelay: "50ms", animationFillMode: "both" }}>
            {t("meemSpecial.sameSystem")}
          </h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "100ms", animationFillMode: "both" }}>
            {t("meemSpecial.sameSystemDesc")}
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="border-stone-200/80 bg-stone-50/50 overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-stone-200">
                    <Hand className="w-6 h-6 text-stone-600" />
                  </div>
                  <div>
                    <CardTitle className="text-stone-900 text-lg">{t("meemSpecial.signedToText")}</CardTitle>
                    <p className="text-sm text-stone-600 mt-0.5">{t("meemSpecial.signedToTextSub")}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-stone-600 text-sm">
                Sign in front of the camera; the system recognizes your signs and outputs text. Vocabulary is configurable by tier—from a core set (e.g. me, my, I, everyday phrases) to the full set of words you want.
              </CardContent>
            </Card>
            <Card className="border-stone-200/80 bg-stone-50/50 overflow-hidden transition-transform duration-300 hover:scale-[1.02] hover:shadow-md">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-stone-200">
                    <BookOpen className="w-6 h-6 text-stone-600" />
                  </div>
                  <div>
                    <CardTitle className="text-stone-900 text-lg">{t("meemSpecial.wordsYouWant")}</CardTitle>
                    <p className="text-sm text-stone-600 mt-0.5">{t("meemSpecial.wordsYouWantSub")}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-stone-600 text-sm">
                From a fixed core vocabulary to fully custom word sets. Choose the signs and words that matter for your context—personal use, education, workplace, or public services. Higher tiers support more languages and unlimited custom vocabulary.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Custom avatar — special paid feature */}
      <section className="border-b border-stone-200/80 bg-stone-50">
        <div className="container mx-auto px-4 py-14">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <Badge className="bg-amber-100 text-amber-800 border-0 font-medium">{t("meemSpecial.paidAddOn")}</Badge>
            </div>
            <h2 className="text-2xl font-bold text-stone-900 mb-2">
              {t("meemSpecial.customAvatar")}
            </h2>
            <p className="text-stone-600 mb-6">
              Like the signing character in <em>Avatar</em>, you can choose the avatar that delivers text-to-sign. Pick the look and style you want: whoever you want signing for you. This is a <strong>special paid add-on</strong> available on Professional and Enterprise tiers. Contact us to add Custom Avatar to your plan.
            </p>
            <Card className="border-amber-200 bg-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-amber-100">
                    <UserCircle2 className="w-6 h-6 text-amber-700" />
                  </div>
                  <div>
                    <CardTitle className="text-stone-900 text-lg">Choose the avatar you want</CardTitle>
                    <p className="text-sm text-stone-600 mt-0.5">Special feature — paid add-on</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-stone-600 text-sm">
                Select from a range of avatars to represent the signer in text-to-sign. Different looks, styles, and characters—so the signing experience matches what you need. Available as an add-on for Professional and Enterprise; pricing on request.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Deployment: Cloud vs Offline */}
      <section className="border-b border-stone-200/80 bg-white">
        <div className="container mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-stone-900 text-center mb-2">
            {t("meemSpecial.deployment")}
          </h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">
            {t("meemSpecial.cloudBased")} for easy setup, or {t("meemSpecial.offlineOnPrem")} for full data control and use without internet.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="border-stone-200/80 bg-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-stone-200">
                    <Cloud className="w-6 h-6 text-stone-600" />
                  </div>
                  <div>
                    <CardTitle className="text-stone-900 text-lg">{t("meemSpecial.cloudBased")}</CardTitle>
                    <p className="text-sm text-stone-600 mt-0.5">Hosted by Meem Ai</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-stone-600 text-sm">
                Use from any device with a camera and internet. Automatic updates, no local install. Ideal for individuals, schools, and organizations that want to get started quickly.
              </CardContent>
            </Card>
            <Card className="border-stone-200/80 bg-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-200">
                    <Server className="w-6 h-6 text-stone-700" />
                  </div>
                  <div>
                    <CardTitle className="text-stone-900 text-lg">{t("meemSpecial.offlineOnPrem")}</CardTitle>
                    <p className="text-sm text-stone-600 mt-0.5">Your device or network</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-stone-600 text-sm">
                Run on your own hardware with no internet required. Full control over data and privacy. Available on higher tiers for organizations that need offline or on‑premise deployment.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tiers — by language + vocabulary */}
      <section className="py-14 bg-white border-b border-stone-200/80">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-stone-900 text-center mb-2">
            {t("meemSpecial.tiersTitle")}
          </h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">
            Choose how many sign languages you need and how much vocabulary you want—including custom “words you want” and full signed-to-text.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={`relative overflow-hidden ${
                  tier.highlighted
                    ? "border-2 border-stone-400 bg-white shadow-lg ring-2 ring-stone-300/50"
                    : "border-stone-200/80 bg-white"
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-teal-500" />
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-stone-900">{tier.name}</CardTitle>
                    {tier.highlighted && (
                      <Badge className="bg-stone-800 text-white border-0">Popular</Badge>
                    )}
                  </div>
                  <p className="text-sm text-stone-600 mt-1">{tier.description}</p>
                  <div className="mt-3 space-y-1.5 text-xs">
                    <p className="flex items-center gap-1.5 text-stone-700 font-medium">
                      <Languages className="w-3.5 h-3.5 text-stone-600" />
                      {tier.languages}
                    </p>
                    <p className="flex items-center gap-1.5 text-stone-700 font-medium">
                      <BookOpen className="w-3.5 h-3.5 text-stone-600" />
                      {tier.vocabulary}
                    </p>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <ul className="space-y-2 text-sm text-stone-700">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-stone-600 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Feature comparison table */}
      <section className="py-14 bg-stone-50 border-b border-stone-200/80">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-stone-900 text-center mb-2">
            {t("meemSpecial.featureComparison")}
          </h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto mb-10">
            Signed-to-text, vocabulary options, and deployment by tier.
          </p>
          <div className="overflow-x-auto max-w-4xl mx-auto rounded-lg border border-stone-200/80 bg-white">
            <Table>
              <TableHeader>
                <TableRow className="border-stone-200/80 bg-stone-50 hover:bg-stone-50">
                  <TableHead className="text-stone-700 font-semibold">Feature</TableHead>
                  <TableHead className="text-center text-stone-700 font-semibold">Starter</TableHead>
                  <TableHead className="text-center text-stone-700 font-semibold">Professional</TableHead>
                  <TableHead className="text-center text-stone-700 font-semibold">Enterprise</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonRows.map((row) => (
                  <TableRow key={row.feature} className="border-stone-200/80">
                    <TableCell className="font-medium text-stone-800">{row.feature}</TableCell>
                    <TableCell className="text-center">
                      {row.starter ? (
                        <Check className="w-5 h-5 text-stone-600 mx-auto" />
                      ) : (
                        <span className="text-stone-300">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.professional ? (
                        <Check className="w-5 h-5 text-stone-600 mx-auto" />
                      ) : (
                        <span className="text-stone-300">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {row.enterprise ? (
                        <Check className="w-5 h-5 text-stone-600 mx-auto" />
                      ) : (
                        <span className="text-stone-300">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Built for inclusion */}
      <section className="py-14 bg-white border-b border-stone-200/80">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-stone-900 text-center mb-10">
            {t("meemSpecial.builtForInclusion")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Hand, title: "Sign-first design", text: "Built for sign language users and the words they actually use." },
              { icon: Type, title: "Signed-to-text", text: "Turn signs into text in real time with the vocabulary you choose." },
              { icon: Heart, title: "Empathetic & inclusive", text: "Designed with and for Deaf and hard-of-hearing communities." },
              { icon: Shield, title: "Privacy & control", text: "Cloud or offline; you choose where your data lives." },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="p-5 rounded-lg bg-stone-50 border border-stone-200/80 text-center"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-stone-200 mb-3">
                  <Icon className="w-5 h-5 text-stone-600" />
                </div>
                <h3 className="font-semibold text-stone-900">{title}</h3>
                <p className="text-sm text-stone-600 mt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-stone-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-stone-900 mb-2">
            {t("meemSpecial.getTheWords")}
          </h2>
          <p className="text-stone-600 mb-6 max-w-xl mx-auto">
            {t("meemSpecial.getTheWordsDesc")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-stone-800 text-white font-medium rounded-lg hover:bg-stone-900 transition-colors"
            >
              {t("meemSpecial.contactUs")}
            </Link>
            <a
              href="mailto:meemaitech@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 border border-stone-300 text-stone-700 font-medium rounded-lg hover:bg-stone-100 transition-colors"
            >
              {t("meemSpecial.emailUs")}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MeemSpecial;
