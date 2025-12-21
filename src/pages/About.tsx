import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Brain, Cpu, Zap, Target, Users, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-6 py-2 border border-primary/30 bg-primary/5 backdrop-blur-sm">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-mono text-primary uppercase tracking-wider">About MEEM AI</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-foreground leading-tight">
              Pioneering the <span className="text-primary text-glow">Future</span> of AI
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We are a cutting-edge AI company dedicated to developing revolutionary artificial intelligence solutions that transform industries and empower businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 border-t border-primary/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-black text-foreground">
                Our <span className="text-primary">Mission</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At MEEM AI, we believe in harnessing the power of artificial intelligence to solve complex problems and create meaningful impact. Our mission is to develop custom AI solutions that are tailored to meet the unique needs of each client.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We specialize in building intelligent systems that learn, adapt, and evolve—empowering businesses to stay ahead in an ever-changing technological landscape.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Cpu, label: "Custom LLMs", color: "primary" },
                { icon: Zap, label: "Voice Agents", color: "accent" },
                { icon: Target, label: "Medical AI", color: "secondary" },
                { icon: Lightbulb, label: "AR Navigation", color: "primary" },
              ].map((item, i) => (
                <div key={i} className={`border-2 border-${item.color}/30 bg-${item.color}/5 p-6 text-center space-y-3`}>
                  <item.icon className={`w-10 h-10 text-${item.color} mx-auto`} />
                  <span className="block font-mono text-sm text-foreground uppercase tracking-wider">{item.label}</span>
                </div>
              ))}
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

      <Footer />
    </div>
  );
};

export default About;
