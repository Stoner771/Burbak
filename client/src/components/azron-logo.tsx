import azronLogoImg from "@assets/SAVE_20250808_212417_1755334769803.jpg";

interface AzronLogoProps {
  className?: string;
}

export function AzronLogo({ className = "" }: AzronLogoProps) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <img 
        src={azronLogoImg} 
        alt="AZRON Logo" 
        className="w-10 h-10 rounded-lg object-cover"
        data-testid="img-azron-logo"
      />
      <span className="text-2xl font-orbitron font-bold text-electric-blue">
        AZRON
      </span>
    </div>
  );
}