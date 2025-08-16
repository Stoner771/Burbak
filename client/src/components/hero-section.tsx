export function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById('products');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 px-4">
      {/* Electric Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-electric-blue/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-bright/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="text-center z-10 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-orbitron font-black mb-6 animate-glow-pulse text-glow">
          🔥 Premium Cheats for<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-cyan-bright">
            Mobile & PC
          </span> 🔥
        </h2>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          Dominate the battlefield with our undetectable, premium gaming cheats. 
          Safe, secure, and always updated.
        </p>
        
        <button 
          onClick={scrollToProducts}
          className="group relative inline-flex items-center px-12 py-4 text-xl font-bold text-white bg-gradient-to-r from-electric-blue to-cyan-bright rounded-full hover:shadow-2xl hover:shadow-electric-blue/50 transition-all duration-300 transform hover:scale-105"
          data-testid="button-buy-now-hero"
        >
          <span className="mr-2">⚡</span>
          Buy Now
          <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </section>
  );
}
