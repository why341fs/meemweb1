const Footer = () => {
  return (
    <footer className="relative py-16 px-4 border-t-2 border-primary/30 bg-card/20 overflow-hidden">
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>
      
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-primary opacity-50 blur-md"></div>
                <div className="relative w-full h-full border-2 border-primary bg-primary/10">
                  <div className="absolute top-1 left-1 w-2 h-2 bg-primary"></div>
                  <div className="absolute bottom-1 right-1 w-2 h-2 bg-accent"></div>
                </div>
              </div>
              <div>
                <span className="text-xl font-black text-primary font-mono">MEEM</span>
                <span className="text-xl font-black text-foreground font-mono">AI</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-light">
              Next-generation AI solutions for the future of intelligence
            </p>
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary animate-pulse"></div>
              <div className="w-2 h-2 bg-accent animate-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-2 h-2 bg-secondary animate-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
          </div>

          {/* Modules */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-primary/30 pb-2">Modules</h4>
            <ul className="space-y-3 text-sm text-muted-foreground font-mono">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <span className="text-primary">›</span> Custom LLM
              </a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <span className="text-primary">›</span> Voice Agents
              </a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <span className="text-primary">›</span> Medical AI
              </a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
                <span className="text-primary">›</span> AR Navigation
              </a></li>
            </ul>
          </div>

          {/* Core */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-accent/30 pb-2">Core</h4>
            <ul className="space-y-3 text-sm text-muted-foreground font-mono">
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2">
                <span className="text-accent">›</span> About
              </a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2">
                <span className="text-accent">›</span> Careers
              </a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2">
                <span className="text-accent">›</span> Research
              </a></li>
              <li><a href="#" className="hover:text-accent transition-colors flex items-center gap-2">
                <span className="text-accent">›</span> Contact
              </a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-black text-foreground mb-6 uppercase tracking-wider text-sm font-mono border-b border-secondary/30 pb-2">Legal</h4>
            <ul className="space-y-3 text-sm text-muted-foreground font-mono">
              <li><a href="#" className="hover:text-secondary transition-colors flex items-center gap-2">
                <span className="text-secondary">›</span> Privacy
              </a></li>
              <li><a href="#" className="hover:text-secondary transition-colors flex items-center gap-2">
                <span className="text-secondary">›</span> Terms
              </a></li>
              <li><a href="#" className="hover:text-secondary transition-colors flex items-center gap-2">
                <span className="text-secondary">›</span> Security
              </a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-primary/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground font-mono">
            <span className="text-primary">©</span> {new Date().getFullYear()} MEEM AI
            <span className="text-primary ml-2">•</span>
            <span className="ml-2">ALL RIGHTS RESERVED</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
            <div className="w-2 h-2 bg-primary animate-pulse"></div>
            <span className="text-primary uppercase tracking-wider">System Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
