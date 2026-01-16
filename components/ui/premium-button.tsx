'use client';

import { useState } from 'react';

interface PremiumButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

const PremiumButton: React.FC<PremiumButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className = '',
  onClick 
}) => {
  const [isPressed, setIsPressed] = useState(false);

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);

  const baseClasses = "relative overflow-hidden rounded-lg font-medium transition-all duration-300";
  
  const variantClasses = {
    primary: `
      bg-gradient-to-r from-orange-500 to-red-600 text-white px-8 py-3
      hover:scale-[1.03] hover:shadow-xl hover:shadow-orange-500/25
      active:scale-[0.98]
      group
    `,
    secondary: `
      bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-3
      hover:bg-white/20 hover:scale-[1.03] hover:shadow-xl hover:shadow-white/25
      active:scale-[0.98]
      group
    `
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${isPressed ? 'scale-[0.98]' : ''}`}
      onClick={onClick}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      <span className="relative z-10">{children}</span>
      
      {/* Glow ring effect */}
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-orange-400/30 transition-all duration-300"></div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Ripple effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </button>
  );
};

export default PremiumButton;
