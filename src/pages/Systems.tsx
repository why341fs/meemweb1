import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Server, Database, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Systems = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navbar />

      {/* Hero */}
      <header className="pt-12 pb-8 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground">Systems</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">Explore the two specialist branches of Meem Ai and the core systems we design to power them.</p>
        </div>
      </header>

      {/* Branch Cards */}
      <section className="px-4 pb-12">
        <div className="container mx-auto grid gap-8 md:grid-cols-2 items-stretch">
          <div className="p-8 rounded-lg bg-card/60 border border-border shadow-sm h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold">Meem Ai Health</h2>
              <p className="mt-2 text-muted-foreground">Focused on healthcare partners—helping improve clinical workflows, documentation, and diagnostic support with privacy and safety in mind.</p>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/contact" className="inline-block px-5 py-2 bg-primary text-white rounded">Contact Sales</Link>
              <a href="#features" className="inline-block px-5 py-2 border border-primary text-primary rounded">Learn more</a>
            </div>
          </div>

          <div className="p-8 rounded-lg bg-card/60 border border-border shadow-sm h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold">Meem Ai Special</h2>
              <p className="mt-2 text-muted-foreground">Designing inclusive, assistive AI for people with disabilities—products that increase accessibility, independence, and quality of life.</p>
            </div>

            <div className="mt-6 flex gap-3">
              <Link to="/contact" className="inline-block px-5 py-2 bg-primary text-white rounded">Contact Us</Link>
              <a href="#features" className="inline-block px-5 py-2 border border-accent text-accent rounded">Read more</a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Systems Grid */}
      <section id="features" className="px-4 pb-16">
        <div className="container mx-auto">
          <h3 className="text-2xl font-bold mb-6">Core Systems</h3>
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
          <h3 className="text-2xl font-bold mb-4">Ready to evaluate a pilot?</h3>
          <p className="text-muted-foreground mb-6">Tell us about your goals and we'll propose a short pilot to demonstrate value.</p>
          <div className="flex justify-center gap-4">
            <Link to="/contact" className="inline-block px-6 py-3 bg-primary text-white rounded">Request a pilot</Link>
            <a href="mailto:hello@meemai.com" className="inline-block px-6 py-3 border border-primary text-primary rounded">Email us</a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Systems;