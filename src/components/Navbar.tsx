import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/50 backdrop-blur-xl border-b border-primary/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 bg-gradient-primary opacity-50 blur-md group-hover:opacity-70 transition-opacity"></div>
              <div className="relative w-full h-full border-2 border-primary bg-primary/10">
                <div className="absolute top-1 left-1 w-2 h-2 bg-primary"></div>
                <div className="absolute bottom-1 right-1 w-2 h-2 bg-accent"></div>
              </div>
            </div>
            <div>
              <span className="text-2xl font-black text-primary text-glow font-mono tracking-tighter">MEEM</span>
              <span className="text-2xl font-black text-foreground font-mono tracking-tighter">AI</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/about" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
              About Us
            </Link>
            <a href="#features" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
              Systems
            </a>
            <Link to="/contact" className="text-foreground hover:text-primary transition-colors font-mono text-sm uppercase tracking-wider">
              Contact Us
            </Link>
            <Button 
              variant="outline" 
              className="border-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary font-mono uppercase tracking-wider"
            >
              Connect
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="icon" className="md:hidden border border-primary/30 hover:bg-primary/10">
            <Menu className="w-6 h-6 text-primary" />
          </Button>
        </div>
      </div>
      
      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
    </nav>
  );
};

export default Navbar;
