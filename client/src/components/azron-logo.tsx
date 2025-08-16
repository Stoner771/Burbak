export function AzronLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };
  
  const textSizeClasses = {
    sm: "text-lg",
    md: "text-2xl",
    lg: "text-3xl"
  };

  return (
    <div className="relative">
      <div className={`${sizeClasses[size]} bg-gradient-to-br from-electric-blue to-cyan-bright rounded-lg flex items-center justify-center animate-electric-pulse`}>
        <span className={`${textSizeClasses[size]} font-orbitron font-black text-white`}>
          A
        </span>
      </div>
    </div>
  );
}
