import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CheckoutModal } from "./checkout-modal";
import { Target, Zap, Shield, Gamepad2, Bolt, Smartphone, Monitor } from "lucide-react";
import type { Product, ProductSubscription } from "@shared/schema";

const mobileProducts: Product[] = [
  {
    id: "aimbot-location-lock",
    name: "Aimbot & Location Lock",
    category: "mobile",
    icon: "Target",
    features: [
      "Works in selected location",
      "Stable & Safe", 
      "Main ID Safe",
      "No-Root Needed"
    ],
    subscriptions: [
      { duration: "2 Months", price: 499 }
    ]
  },
  {
    id: "aimbot-pack-main-id",
    name: "Aimbot Pack Main ID Safe",
    category: "mobile", 
    icon: "Target",
    features: [
      "Aimbot + Adjustable FOV",
      "ESP (Enemies)",
      "Anti-Ban Protection",
      "No-Root Needed"
    ],
    subscriptions: [
      { duration: "7 Days", price: 399 },
      { duration: "15 Days", price: 799 },
      { duration: "31 Days", price: 1499 }
    ]
  },
  {
    id: "aimkill-pack",
    name: "AimKill Pack",
    category: "mobile",
    icon: "Zap", 
    features: [
      "Aimbot + FOV + AimKill + Fast Gun Switch",
      "Speed Hack",
      "ESP (Full Visibility)",
      "Anti-Ban Protection"
    ],
    subscriptions: [
      { duration: "7 Days", price: 699 },
      { duration: "15 Days", price: 1499 },
      { duration: "31 Days", price: 1999 }
    ]
  }
];

const pcProducts: Product[] = [
  {
    id: "azron-emulator-bypass",
    name: "AZRON Emulator Bypass",
    category: "pc",
    icon: "Shield",
    features: [
      "Anti-Ban Protection",
      "ADB Bypass", 
      "Lobby Bypass",
      "Streamer Mode",
      "Internet Block/Unblock"
    ],
    subscriptions: [
      { duration: "7 Days", price: 699 },
      { duration: "15 Days", price: 1299 },
      { duration: "31 Days", price: 1999 },
      { duration: "Lifetime", price: 5999 }
    ]
  },
  {
    id: "azron-external-panel",
    name: "AZRON External Panel", 
    category: "pc",
    icon: "Gamepad2",
    features: [
      "Aimbot Types",
      "Sniper Settings",
      "Chams Menu",
      "RGB ESP",
      "Keybinds"
    ],
    subscriptions: [
      { duration: "7 Days", price: 299 },
      { duration: "15 Days", price: 499 },
      { duration: "31 Days", price: 999 },
      { duration: "Lifetime", price: 1999 }
    ]
  },
  {
    id: "azron-combo-panel",
    name: "AZRON Combo Panel",
    category: "pc", 
    icon: "Bolt",
    features: [
      "Aimbot",
      "ESP",
      "Speed Hack", 
      "Telekill",
      "Ghost Hack & Streamer Mode"
    ],
    subscriptions: [
      { duration: "7 Days", price: 299 },
      { duration: "15 Days", price: 499 },
      { duration: "31 Days", price: 999 },
      { duration: "Lifetime", price: 1999 }
    ]
  }
];

function getProductIcon(iconName: string) {
  const iconProps = { className: "w-8 h-8 text-white" };
  
  switch (iconName) {
    case "Target":
      return <Target {...iconProps} />;
    case "Zap":
      return <Zap {...iconProps} />;
    case "Shield":
      return <Shield {...iconProps} />;
    case "Gamepad2":
      return <Gamepad2 {...iconProps} />;
    case "Bolt":
      return <Bolt {...iconProps} />;
    default:
      return <Target {...iconProps} />;
  }
}

function ProductCard({ product, onBuyNow }: { product: Product; onBuyNow: () => void }) {
  return (
    <div className="group bg-card-bg hover:bg-card-hover rounded-2xl p-6 border border-electric-blue/30 hover:border-electric-blue transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-electric-blue/20">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-br from-electric-blue to-cyan-bright rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
          {getProductIcon(product.icon)}
        </div>
        <h5 className="text-2xl font-orbitron font-bold mb-2">{product.name}</h5>
        {product.subscriptions.length === 1 ? (
          <>
            <div className="text-3xl font-bold text-electric-blue mb-4">₹{product.subscriptions[0].price}</div>
            <div className="text-sm text-gray-400 mb-4">{product.subscriptions[0].duration} Access</div>
          </>
        ) : (
          <div className="text-sm text-gray-400 mb-4">Multiple Duration Options</div>
        )}
      </div>
      
      <ul className="space-y-3 mb-8 text-sm">
        {product.features.map((feature, index) => (
          <li key={index} className="flex items-center space-x-2">
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button 
        onClick={onBuyNow}
        className="w-full bg-gradient-to-r from-electric-blue to-cyan-bright text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-electric-blue/50 transition-all duration-300 transform hover:scale-105"
        data-testid={`button-buy-now-${product.id}`}
      >
        Buy Now
      </Button>
    </div>
  );
}

export function ProductsSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBuyNow = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section id="products" className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h3 className="text-4xl md:text-5xl font-orbitron font-bold mb-4 animate-glow-pulse text-glow-soft">
            Choose Your <span className="text-electric-blue">Arsenal</span>
          </h3>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Premium gaming cheats designed for maximum performance and safety
          </p>
        </div>

        {/* Mobile Packs Section */}
        <div className="mb-16">
          <h4 className="text-3xl font-orbitron font-bold text-center mb-8 text-electric-blue flex items-center justify-center gap-3">
            <Smartphone className="w-8 h-8" />
            Mobile Packs
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onBuyNow={() => handleBuyNow(product)}
              />
            ))}
          </div>
        </div>

        {/* PC Packs Section */}
        <div>
          <h4 className="text-3xl font-orbitron font-bold text-center mb-8 text-electric-blue flex items-center justify-center gap-3">
            <Monitor className="w-8 h-8" />
            PC Packs
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pcProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onBuyNow={() => handleBuyNow(product)}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedProduct && (
        <CheckoutModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
