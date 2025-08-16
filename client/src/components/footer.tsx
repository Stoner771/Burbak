import { AzronLogo } from "./azron-logo";

export function Footer() {
  return (
    <footer id="contact" className="bg-card-bg border-t border-electric-blue/30 py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <AzronLogo className="scale-75" />
          <span className="text-lg font-orbitron font-bold">AZRON Cheats</span>
        </div>
        <p className="text-gray-400 mb-4" data-testid="text-copyright">
          © 2025 AZRON Cheats | Safe & Secure
        </p>
        <p className="text-sm text-gray-500">
          Premium gaming enhancements for mobile and PC platforms. 
          All cheats are regularly updated and designed for maximum safety.
        </p>
      </div>
    </footer>
  );
}
