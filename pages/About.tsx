import React from 'react';
import { CheckCircle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedBackground from '../components/AnimatedBackground';

const About: React.FC = () => {
  const trainers = [
    { name: "Alex Ryker", role: "Head Coach", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop" },
    { name: "Sarah Connor", role: "Crossfit Expert", img: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1887&auto=format&fit=crop" },
    { name: "Mike Titan", role: "Bodybuilding", img: "https://images.unsplash.com/photo-1597347343908-2937e7dcc560?q=80&w=1887&auto=format&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black transition-colors duration-300 overflow-hidden">
      {/* Header */}
      <div className="bg-black pt-32 pb-20 relative">
        <AnimatedBackground variant="grid" />
        <div className="absolute top-[-50%] right-[-10%] w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] animate-blob pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <ScrollReveal>
            <h1 className="text-6xl md:text-8xl font-display font-black text-white uppercase mb-6 italic">About <span className="text-primary text-outline-white">X1</span></h1>
            <div className="w-32 h-2 bg-primary mb-10"></div>
            <p className="text-gray-400 text-xl max-w-3xl leading-relaxed font-light">
              Established in 2024, X1 Fitness was born from a simple idea: fitness should be accessible, motivating, and effective. We combine old-school dedication with modern science to help you achieve your peak potential.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Mission Section */}
      <section className="bg-gray-50 dark:bg-dark-lighter py-24 border-y border-gray-200 dark:border-white/5 overflow-hidden transition-colors duration-300 relative">
        <AnimatedBackground variant="particles" />
         
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center relative z-10">
          <ScrollReveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-xl animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="relative w-full h-[600px] object-cover rounded-lg shadow-2xl z-10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-10 -right-10 z-20 bg-black p-6 border border-primary/30 animate-float-delayed hidden md:block">
                 <p className="text-white font-display font-bold text-4xl">100%</p>
                 <p className="text-primary text-xs tracking-widest uppercase">Dedication</p>
              </div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
             <h3 className="text-primary font-bold uppercase tracking-[0.2em] mb-4">Our Mission</h3>
             <h2 className="text-5xl font-display font-bold text-gray-900 dark:text-white uppercase mb-8 leading-tight">Building Stronger <br/> Humans</h2>
             <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg">
               We aren't just a place to sweat. We are a community dedicated to self-improvement. Our mission is to provide the tools, guidance, and atmosphere necessary for anyone to surpass their limitations.
             </p>
             <ul className="space-y-6">
               {[
                 "State of the art equipment from Rogue & Hammer Strength",
                 "Certified nutritionists available on-site",
                 "Open 24 hours a day, 7 days a week",
                 "Dedicated recovery zone with sauna and ice baths"
               ].map((item, idx) => (
                 <li key={idx} className="flex items-center gap-4 text-gray-800 dark:text-white p-4 bg-white dark:bg-black/50 border border-gray-200 dark:border-white/5 rounded-lg hover:border-primary/50 transition-colors group">
                   <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                      <CheckCircle className="text-primary group-hover:text-white w-5 h-5 shrink-0 transition-colors" />
                   </div>
                   <span className="font-medium">{item}</span>
                 </li>
               ))}
             </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white dark:bg-black transition-colors duration-300 relative overflow-hidden">
        <AnimatedBackground variant="grid" />
        {/* Background Text Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-black text-gray-100 dark:text-white/5 uppercase opacity-50 select-none pointer-events-none whitespace-nowrap">
          The Team
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h2 className="text-5xl font-display font-black text-gray-900 dark:text-white uppercase mb-4 italic">Meet The Team</h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">Our coaches are certified professionals dedicated to helping you reach your goals safely and efficiently.</p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {trainers.map((trainer, idx) => (
              <ScrollReveal key={idx} delay={idx * 150}>
                <div className="group relative border-2 border-transparent hover:border-primary transition-all duration-500 shadow-lg dark:shadow-none">
                  <div className="overflow-hidden h-[600px] w-full bg-gray-200 dark:bg-dark-lighter relative">
                    {/* Image overlay gradient on hover */}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                    <img 
                      src={trainer.img} 
                      alt={trainer.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent pt-32 z-20">
                    <h3 className="text-3xl font-display font-bold text-white uppercase italic translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{trainer.name}</h3>
                    <p className="text-primary font-bold tracking-widest text-sm uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">{trainer.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;