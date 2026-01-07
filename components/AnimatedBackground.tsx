import React from 'react';

type Variant = 'blobs' | 'grid' | 'particles';

interface AnimatedBackgroundProps {
  variant?: Variant;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
}

const AnimatedBackground: React.FC<AnimatedBackgroundProps> = ({ 
  variant = 'blobs', 
  className = '',
  intensity = 'medium'
}) => {
  const opacityClass = intensity === 'low' ? 'opacity-10' : intensity === 'medium' ? 'opacity-20' : 'opacity-30';
  const gridOpacity = 'opacity-[0.03] dark:opacity-[0.07]';

  if (variant === 'blobs') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <div className={`absolute top-0 -left-4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-[80px] ${opacityClass} animate-blob`}></div>
        <div className={`absolute top-1/2 -right-20 w-80 h-80 bg-blue-500/10 rounded-full mix-blend-multiply filter blur-[80px] ${opacityClass} animate-blob animation-delay-2000`}></div>
        <div className={`absolute -bottom-20 left-1/3 w-80 h-80 bg-red-500/10 rounded-full mix-blend-multiply filter blur-[80px] ${opacityClass} animate-blob animation-delay-4000`}></div>
      </div>
    );
  }

  if (variant === 'grid') {
    return (
      <div className={`absolute inset-0 overflow-hidden pointer-events-none ${gridOpacity} ${className}`}>
        <div 
          className="absolute inset-0 animate-grid-pan"
          style={{
            backgroundImage: 'linear-gradient(to right, #808080 1px, transparent 1px), linear-gradient(to bottom, #808080 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white dark:to-black"></div>
      </div>
    );
  }

  if (variant === 'particles') {
    return (
       <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
          {[...Array(8)].map((_, i) => (
            <div 
              key={i}
              className="absolute bg-primary/30 rounded-full animate-float"
              style={{
                width: Math.random() * 8 + 4 + 'px',
                height: Math.random() * 8 + 4 + 'px',
                top: Math.random() * 100 + '%',
                left: Math.random() * 100 + '%',
                animationDelay: Math.random() * 5 + 's',
                animationDuration: Math.random() * 10 + 15 + 's',
                opacity: 0.3
              }}
            ></div>
          ))}
       </div>
    );
  }

  return null;
};

export default AnimatedBackground;