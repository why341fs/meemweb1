import { useTranslation } from "react-i18next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
  Cloud,
  Server,
  Shield,
  Stethoscope,
  FileText,
  BarChart3,
  Sparkles,
  PenLine,
} from "lucide-react";

/* Pricing in BHD – Bahraini Dinar. Storage: suitable for small practices (Starter), growing clinics (Medium), hospitals (Enterprise). */
const webPricing = [
  { tier: "Starter", doctors: "Up to 12–15", storage: "75 GB", monthly: "50 BHD" },
  { tier: "Medium", doctors: "Up to 30–50", storage: "300 GB", monthly: "95–120 BHD" },
  { tier: "Enterprise", doctors: "Custom", storage: "Custom", monthly: "Custom" },
];

const localPricing = [
  { tier: "Starter", doctors: "Up to 12–15", storage: "75 GB", monthly: "66 BHD", oneTime: "550–650 BHD" },
  { tier: "Medium", doctors: "Up to 30–50", storage: "300 GB", monthly: "130–160 BHD", oneTime: "1,100–1,400 BHD" },
  { tier: "Enterprise", doctors: "Custom", storage: "Custom", monthly: "Custom", oneTime: "Custom" },
];

/* Full feature list – every item from the spec */
const featureCategories: { title: string; items: string[] }[] = [
  {
    title: "Core – Patients",
    items: [
      "Patient registry – Add, edit, archive, search patients; patient list with filters.",
      "Patient details – Name, CPR, contact, DOB, gender, address, notes.",
      "Profile photo – Upload and store patient photo.",
      "Patient documents – Folders; upload files (PDF, Word, Excel, images); view, edit (in-app editor), move, delete; print; export to PDF.",
      "Dental notes – Dental chart, teeth notation and notes per patient.",
      "Allergies – Record and display patient allergies.",
      "Family – Link family members to a patient.",
      "Insurance – Insurance details per patient.",
      "Patient appointments – List of appointments linked to the patient.",
      "Services, invoice – Patient-level services and invoicing (linked to appointments).",
      "Encounters – Clinical encounter forms (create, fill, save to patient, print).",
      "Medications, prescriptions – Create prescriptions (e.g. inhale prescription), use form templates; save to patient documents; print.",
      "Re-download, full sync – Re-download all patients and appointments (Settings, System & backup).",
    ],
  },
  {
    title: "Appointments & calendar",
    items: [
      "Calendar – Day, week, or month view; appointments with time, patient, doctor, notes.",
      "Appointments – Create, edit, reschedule, cancel; link to patient and operator (doctor).",
      "Waiting area – View and manage patients in the waiting queue.",
      "Shared calendar – All doctors see the same calendar and appointments (when PB rules allow).",
    ],
  },
  {
    title: "Lab",
    items: [
      "Labworks – Lab orders linked to appointments; laboratory name, notes, due date, received date; mark received; filter and search.",
      "Lab requisition – Print lab requisition for appointments.",
    ],
  },
  {
    title: "Finance",
    items: [
      "Invoices – Create invoices; link to patient and appointments; invoice number, amounts, balance due.",
      "Payments – Record payments against invoices.",
      "Expenses – Record expenses (e.g. orders); track cost; link to finance.",
      "Salary – Salary records for staff (admin, finance).",
      "Finance overview – Net profit, revenue, outstanding, overdue counts; recent invoices.",
    ],
  },
  {
    title: "Services & billing",
    items: [
      "Services – Define services (name, price, category); manage list.",
      "Categories – Service categories for grouping.",
      "Packages – Service packages (bundles).",
      "Analytics – Services analytics (usage, revenue, etc.).",
    ],
  },
  {
    title: "Hospital forms & documents",
    items: [
      "Forms library – Hospital form templates (e.g. prescriptions, encounters, letters).",
      "Form types – Editable Word-like documents (MEEM, UMO editor) and layout, PDF-style forms.",
      "Fill forms – Fill forms for a patient; save to patient documents; print.",
      "Document editor – In-app editor for Office-type documents (edit, save, export PDF).",
      "Print – Print prescriptions, encounters, referrals, labels (patient label, encounter label), invoices.",
    ],
  },
  {
    title: "AI & smart features",
    items: [
      "AI in document editor – Word-like editor with built-in AI that can help write and suggest content; clinicians keep full control and can edit or reject any suggestion.",
      "Autofill – The system can autofill PDF notes and forms (e.g. encounter notes, prescriptions) using patient and context data to save time while you review and adjust.",
    ],
  },
  {
    title: "Pharmacy",
    items: [
      "Medicine list – Add, edit medicines; names, codes, stock info.",
      "Pharmacy stock – Stock levels and management.",
      "Dispensing – Record dispensing to patients.",
      "Barcode scanner – Scan barcode; lookup medicine/product (camera/scanner).",
      "Pharmacy sync – Sync medicines, stock, dispensings across devices.",
    ],
  },
  {
    title: "Communications",
    items: [
      "Email – Send emails from the app (via backend); to, subject, body.",
      "Attachments – Attach files and patient documents (including PDFs) to emails.",
      "Patient document picker – Search patient by name or CPR; choose document; add to email.",
      "Quick contacts – Save and use frequent email contacts.",
      "Gmail integration – Optional Gmail API for sending (configured in Settings).",
    ],
  },
  {
    title: "Employees & HR",
    items: [
      "Employees – Employee profiles (name, role, department, etc.).",
      "Employee calendar – Calendar entries for staff (shifts, leave, etc.); separate from patient appointments.",
      "Departments – Organise employees by department.",
    ],
  },
  {
    title: "Accounts & security",
    items: [
      "Accounts – User accounts (doctors, staff); create, edit, disable (admin).",
      "Roles & permissions – Permissions per account (patients, appointments, finance, pharmacy, forms, employees, stats, dashboard, settings, etc.).",
      "Login, logout – Secure login; session handling.",
      "Activity logs – Audit log of actions (login, logout, create, update, delete, print, form fill, settings change, view document, etc.); filter by user, action, date; view in Settings, Activity logs.",
    ],
  },
  {
    title: "Statistics & dashboard",
    items: [
      "Dashboard – Home screen with configurable widgets.",
      "Stats – Appointments today, patients today, new patients, payments, revenue; charts.",
      "Charts – Visual charts for statistics (e.g. revenue, appointments).",
      "Dashboard settings – Choose which sections to show and their order (per user).",
    ],
  },
  {
    title: "Transfers",
    items: [
      "Patient transfers – Transfer patients between clinics/practices; track transfer requests and status.",
    ],
  },
  {
    title: "Settings (admin, clinic)",
    items: [
      "Clinic & branding – Clinic name, logo, favicon, PWA icons.",
      "Billing – Billing-related settings.",
      "Calendar – Calendar columns, working hours, display options.",
      "Diagnosis – Diagnosis list/codes for use in encounters/forms.",
      "Dental – Dental notation and settings.",
      "Laboratories – List of laboratories (for lab orders).",
      "Insurance – Insurance settings/options.",
      "Communications – API URL for communications/email backend; Gmail config (if used).",
      "Security – Security-related options.",
      "System & backup – Re-download patients/appointments; backup to cloud (e.g. DigitalOcean Spaces); backup config and run.",
      "Patient panel – Order of tabs/sections on the patient page.",
      "Personal settings – User's own preferences (e.g. language).",
    ],
  },
  {
    title: "Technical & UX",
    items: [
      "Multi-language – English, Arabic, Spanish (and any other locales in the app).",
      "Sync – Data sync with server (PocketBase); works offline with sync when online.",
      "PWA – Installable web app (icons, favicon).",
      "Responsive – Usable on desktop and smaller screens.",
    ],
  },
];

const MeemHealth = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-20">
      <Navbar />

      {/* Hero */}
      <header className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 py-16 md:py-20 text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-800 border-0 hover:bg-blue-100">
            {t("meemHealth.badge")}
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight">
            {t("meemHealth.title")}
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            {t("meemHealth.subtitle")}
          </p>
        </div>
      </header>

      {/* Two products callout */}
      <section className="border-b border-slate-200 bg-blue-50/50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-3xl mx-auto text-center text-sm text-slate-700 space-y-1">
            <p>{t("meemHealth.twoProducts")}</p>
          </div>
        </div>
      </section>

      {/* Pricing – Web or cloud (SaaS) */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-14">
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="p-2.5 rounded-lg bg-blue-100">
              <Cloud className="w-6 h-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t("meemHealth.webCloud")}
            </h2>
          </div>
          <p className="text-slate-600 text-center max-w-xl mx-auto mb-8">
            {t("meemHealth.hostedBy")}
          </p>
          <div className="overflow-x-auto max-w-4xl mx-auto rounded-lg border border-slate-200">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200 bg-slate-50 hover:bg-slate-50">
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.tier")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.doctors")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.storage")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.monthly")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {webPricing.map((row) => (
                  <TableRow key={row.tier} className="border-slate-200">
                    <TableCell className="font-medium text-slate-800">{row.tier}</TableCell>
                    <TableCell className="text-slate-700">{row.doctors}</TableCell>
                    <TableCell className="text-slate-700">{row.storage}</TableCell>
                    <TableCell className="text-slate-700">{row.monthly}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="text-sm text-slate-500 text-center mt-4">
            Starter: 75 GB storage · Medium: 300 GB storage · Enterprise: custom storage. Quote on request for Enterprise.
          </p>
        </div>
      </section>

      {/* Pricing – Local or on‑prem */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 py-14">
          <div className="flex items-center gap-3 justify-center mb-6">
            <div className="p-2.5 rounded-lg bg-slate-200">
              <Server className="w-6 h-6 text-slate-700" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900">
              {t("meemHealth.localOnPrem")}
            </h2>
          </div>
          <p className="text-slate-600 text-center max-w-xl mx-auto mb-8">
            {t("meemHealth.installedDesc")}
          </p>
          <div className="overflow-x-auto max-w-5xl mx-auto rounded-lg border border-slate-200 bg-white">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-200 bg-slate-50 hover:bg-slate-50">
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.tier")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.doctors")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.storage")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.monthly")}</TableHead>
                  <TableHead className="text-slate-700 font-semibold">{t("meemHealth.oneTime")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {localPricing.map((row) => (
                  <TableRow key={row.tier} className="border-slate-200">
                    <TableCell className="font-medium text-slate-800">{row.tier}</TableCell>
                    <TableCell className="text-slate-700">{row.doctors}</TableCell>
                    <TableCell className="text-slate-700">{row.storage}</TableCell>
                    <TableCell className="text-slate-700">{row.monthly}</TableCell>
                    <TableCell className="text-slate-700">{row.oneTime}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <p className="text-sm text-slate-500 text-center mt-4">
            Starter: 75 GB · Medium: 300 GB · Enterprise: custom storage and pricing — contact us for a quote.
          </p>
        </div>
      </section>

      {/* AI & smart features callout */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            {t("meemHealth.aiFeatures")}
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">
            {t("meemHealth.aiFeaturesDesc")}
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="border-blue-200 bg-blue-50/30 overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-100">
                    <PenLine className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-slate-900 text-lg">AI in the document editor</CardTitle>
                    <p className="text-sm text-slate-600 mt-0.5">Word-like editor with AI assistance</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-slate-600 text-sm">
                The in-app editor (Word-like) includes AI that can help write and suggest content. Clinicians keep full control—edit, accept, or reject any suggestion.
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-blue-50/30 overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-100">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-slate-900 text-lg">Autofill</CardTitle>
                    <p className="text-sm text-slate-600 mt-0.5">PDF notes and forms</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-slate-600 text-sm">
                The system can autofill PDF notes and forms (e.g. encounter notes) using patient and context data. Saves time while you review and adjust as needed.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Full feature list */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">
            {t("meemHealth.fullFeatureList")}
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12">
            {t("meemHealth.fullFeatureDesc")}
          </p>
          <div className="max-w-4xl mx-auto space-y-10">
            {featureCategories.map((cat) => (
              <Card key={cat.title} className="border-slate-200 bg-slate-50/30 overflow-hidden">
                <CardHeader className="pb-2">
                  <CardTitle className="text-slate-900 text-lg">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-slate-700 list-disc list-inside marker:text-blue-500">
                    {cat.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Deployment reminder */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="container mx-auto px-4 py-14">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">
            {t("meemHealth.deployment")}
          </h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-10">
            {t("meemHealth.deploymentDesc")}
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="border-slate-200 bg-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-100">
                    <Cloud className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-slate-900 text-lg">{t("meemHealth.webCloud")}</CardTitle>
                    <p className="text-sm text-slate-600 mt-0.5">{t("meemHealth.webLowerCost")}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-slate-600 text-sm">
                Hosted by Meem Ai. Fast setup, automatic updates. Best for practices that want to focus on care while we handle infrastructure.
              </CardContent>
            </Card>
            <Card className="border-slate-200 bg-white overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-slate-200">
                    <Server className="w-6 h-6 text-slate-700" />
                  </div>
                  <div>
                    <CardTitle className="text-slate-900 text-lg">{t("meemHealth.localOnPrem")}</CardTitle>
                    <p className="text-sm text-slate-600 mt-0.5">{t("meemHealth.localHigherCost")}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="text-slate-600 text-sm">
                Installed at your clinic. Full control over data. Priced higher than web at the same tier; optional one-time fee available for Starter and Medium.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Built for healthcare */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-10">
            {t("meemHealth.builtForHealthcare")}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Privacy & compliance", text: "Designed for sensitive data and regulatory requirements." },
              { icon: Stethoscope, title: "Clinician-first", text: "Workflows that fit how care teams actually work." },
              { icon: FileText, title: "Documentation & reporting", text: "Forms, encounters, prescriptions, and export." },
              { icon: BarChart3, title: "Dashboard & stats", text: "Revenue, appointments, and configurable widgets." },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="p-5 rounded-lg bg-slate-50 border border-slate-200 text-center"
              >
                <div className="inline-flex p-2.5 rounded-lg bg-blue-100 mb-3">
                  <Icon className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="text-sm text-slate-600 mt-1">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-2">
            {t("meemHealth.readyToStart")}
          </h2>
          <p className="text-slate-600 mb-6 max-w-xl mx-auto">
            {t("meemHealth.readyDesc")}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              {t("meemHealth.contactSales")}
            </Link>
            <a
              href="mailto:meemaitech@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition-colors"
            >
              {t("meemHealth.emailUs")}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MeemHealth;
