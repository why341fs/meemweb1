import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Send, MapPin } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const formEl = e.currentTarget as HTMLFormElement;
      const formDataToSend = new FormData(formEl);

      const res = await fetch(formEl.action, {
        method: formEl.method,
        body: formDataToSend,
      });

      if (!res.ok) {
        const err = await res.text();
        console.error('Form submission error', err);
        toast.error('Unable to send message. Please try again later.');
      } else {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({ name: "", email: "", message: "" });
        formEl.reset();
      }
    } catch (err) {
      console.error(err);
      toast.error('An unexpected error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-20"></div>
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-6 py-2 border border-accent/30 bg-accent/5 backdrop-blur-sm">
              <Mail className="w-4 h-4 text-accent" />
              <span className="text-sm font-mono text-accent uppercase tracking-wider">Get in Touch</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-foreground leading-tight">
              Contact <span className="text-accent text-glow-pink">Us</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to transform your business with AI? Reach out to us and let's discuss your next project.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 border-t border-primary/20">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black text-foreground">
                Let's <span className="text-primary">Connect</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Have a question or want to work together? We'd love to hear from you. Reach out through any of the channels below.
              </p>
              
              <div className="space-y-6">
                <a 
                  href="mailto:maram0310200@gmail.com" 
                  className="flex items-center gap-4 p-4 border border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors group"
                >
                  <div className="w-12 h-12 border border-primary/50 bg-primary/10 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">Email</span>
                    <span className="text-foreground group-hover:text-primary transition-colors">maram0310200@gmail.com</span>
                  </div>
                </a>
                
                <a 
                  href="tel:39117780" 
                  className="flex items-center gap-4 p-4 border border-accent/30 bg-accent/5 hover:bg-accent/10 transition-colors group"
                >
                  <div className="w-12 h-12 border border-accent/50 bg-accent/10 flex items-center justify-center">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">Phone</span>
                    <span className="text-foreground group-hover:text-accent transition-colors">39117780</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 border border-secondary/30 bg-secondary/5">
                  <div className="w-12 h-12 border border-secondary/50 bg-secondary/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">Location</span>
                    <span className="text-foreground">Available Worldwide</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="border border-primary/30 bg-card/50 p-8">
              <h3 className="text-2xl font-black text-foreground mb-6">Send a Message</h3>
              <form
                action="https://api.web3forms.com/submit"
                method="POST"
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <input type="hidden" name="access_key" value="63d27dda-99ab-479f-9f7c-93534ba964bd" />

                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Name</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="border-primary/30 bg-background/50 focus:border-primary"
                    maxLength={100}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Email</label>
                  <Input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="border-primary/30 bg-background/50 focus:border-primary"
                    maxLength={255}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Message</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    className="border-primary/30 bg-background/50 focus:border-primary min-h-[150px]"
                    maxLength={1000}
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono uppercase tracking-wider"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
