import { AzronLogo } from "./azron-logo";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-bg/95 backdrop-blur-md border-b border-electric-blue/30">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <AzronLogo size="md" />
          <h1 className="text-xl font-orbitron font-bold animate-glow-pulse text-glow-soft">
            AZRON Cheats 🐲
          </h1>
        </div>
        
        <nav className="hidden md:flex space-x-8">
          <button 
            onClick={() => scrollToSection('home')}
            className="hover:text-electric-blue transition-colors duration-300 font-medium"
            data-testid="nav-home"
          >
            Home
          </button>
          <button 
            onClick={() => scrollToSection('products')}
            className="hover:text-electric-blue transition-colors duration-300 font-medium"
            data-testid="nav-products"
          >
            Products
          </button>
          <button 
            onClick={() => scrollToSection('contact')}
            className="hover:text-electric-blue transition-colors duration-300 font-medium"
            data-testid="nav-contact"
          >
            Contact
          </button>
        </nav>
        
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden p-2 hover:bg-card-bg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          <Menu className="w-6 h-6" />
        </Button>

        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-dark-bg/95 backdrop-blur-md border-b border-electric-blue/30 md:hidden">
            <nav className="flex flex-col space-y-4 p-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="hover:text-electric-blue transition-colors duration-300 font-medium text-left"
                data-testid="nav-home-mobile"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className="hover:text-electric-blue transition-colors duration-300 font-medium text-left"
                data-testid="nav-products-mobile"
              >
                Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="hover:text-electric-blue transition-colors duration-300 font-medium text-left"
                data-testid="nav-contact-mobile"
              >
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
