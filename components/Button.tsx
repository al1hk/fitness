import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'white';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '', 
  ...props 
}) => {
  // Updated base styles: removed translate-y, added scale, added active state
  const baseStyles = "relative overflow-hidden font-display font-bold py-4 px-10 transition-all duration-300 transform hover:scale-105 active:scale-95 uppercase tracking-widest text-sm group";
  
  // Updated variants with specific background color changes
  const variants = {
    primary: "bg-primary text-white border border-primary shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:bg-red-700 hover:border-red-700 hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]",
    outline: "bg-transparent text-primary border border-primary hover:bg-primary hover:text-white",
    white: "bg-white text-dark border border-white hover:bg-gray-200 hover:border-gray-200"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthStyle} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* Glow effect on hover */}
      <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0"></div>
    </button>
  );
};

export default Button;