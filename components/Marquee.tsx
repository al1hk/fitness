import React from 'react';

const Marquee: React.FC = () => {
  const text = "X1 FITNESS • NO PAIN NO GAIN • PUSH LIMITS • X1 FITNESS • TRANSFORM YOURSELF • ";
  const repeatedText = Array(10).fill(text).join("");

  return (
    <div className="relative bg-primary py-4 overflow-hidden border-y border-white/10 rotate-1 shadow-lg z-20">
      <div className="whitespace-nowrap animate-marquee">
        <span className="text-3xl font-display font-black uppercase text-black italic tracking-tighter">
          {repeatedText}
        </span>
      </div>
    </div>
  );
};

export default Marquee;