import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Brain, Cpu, Zap, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-20">
      <Navbar />
      
      {/* Gallery Section (moved to top) */}
      <section className="pt-8 pb-12 px-4">
        <div className="container mx-auto">
          <div className="grid gap-6 lg:grid-cols-3 items-start">
            <div className="lg:col-span-2">
              <img src="/assets/IMG_6290.jpeg" alt="Meem Ai" className="w-full h-96 object-cover rounded-lg shadow-md" />
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
              <img src="/assets/IMG_7032.jpeg" alt="Demo session" className="w-full h-44 object-cover rounded-lg" />
              <img src="/assets/IMG_7381.jpeg" alt="Presenter" className="w-full h-44 object-cover rounded-lg" />
              <img src="/assets/IMG_7435.jpeg" alt="On-stage presentation" className="w-full h-44 object-cover rounded-lg lg:mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Intro */}
      <section className="py-12 px-4 border-t border-primary/10 bg-background">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-foreground mb-4">About Meem Ai</h1>
          <p className="text-lg text-muted-foreground">We build inclusive, practical AI — partnering with healthcare organizations and accessibility programs to deliver real-world impact.</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-foreground">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">At Meem Ai, we design and deploy AI systems that are safe, accessible, and tailored to users' needs. We focus on measurable outcomes and long-term partnerships with clients.</p>
              <div className="flex gap-4 mt-4">
                <a href="/contact" className="inline-block px-5 py-3 rounded bg-primary text-white">Get in touch</a>
                <a href="/systems" className="inline-block px-5 py-3 rounded border border-primary text-primary">Explore Systems</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="border p-6 rounded bg-card/50">
                <Cpu className="w-6 h-6 text-primary" />
                <h3 className="mt-3 font-bold">Custom LLMs</h3>
                <p className="text-sm text-muted-foreground">Models tuned to your data and workflows.</p>
              </div>
              <div className="border p-6 rounded bg-card/50">
                <Zap className="w-6 h-6 text-accent" />
                <h3 className="mt-3 font-bold">Voice & Video</h3>
                <p className="text-sm text-muted-foreground">Conversational interfaces for any channel.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-card/20 border-t border-primary/20">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-foreground mb-4">
              Our <span className="text-accent">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do at MEEM AI
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Innovation",
                description: "We push the boundaries of what's possible with AI, constantly exploring new technologies and methodologies.",
                icon: Lightbulb,
              },
              {
                title: "Excellence",
                description: "We deliver solutions of the highest quality, ensuring every project exceeds expectations.",
                icon: Target,
              },
              {
                title: "Collaboration",
                description: "We work closely with our clients to understand their needs and deliver tailored solutions.",
                icon: Users,
              },
            ].map((value, i) => (
              <div key={i} className="border border-primary/30 bg-background/50 p-8 space-y-4 group hover:border-primary/60 transition-colors">
                <value.icon className="w-12 h-12 text-primary group-hover:text-accent transition-colors" />
                <h3 className="text-xl font-black text-foreground">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-foreground mb-2">Gallery</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              '/assets/IMG_6290.jpeg',
              '/assets/IMG_7032.jpeg',
              '/assets/IMG_7381.jpeg',
              '/assets/IMG_7435.jpeg',
            ].map((src, idx) => (
              <figure key={idx} className="rounded-lg overflow-hidden bg-border">
                <img src={src} alt={`Meem Ai photo ${idx + 1}`} className="w-full h-56 object-cover" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
