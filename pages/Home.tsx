import React, { useEffect, useRef } from 'react';
import { ArrowRight, Activity, Users, Clock, Trophy, Star, Quote } from 'lucide-react';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import Marquee from '../components/Marquee';
import { Link } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';

const Home: React.FC = () => {
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translate3d(0, ${scrollY * 0.5}px, 0)`;
      }

      if (heroTextRef.current) {
        heroTextRef.current.style.transform = `translate3d(0, ${scrollY * -0.2}px, 0)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="w-full overflow-hidden bg-white dark:bg-black transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center overflow-hidden bg-black">
        <div ref={heroBgRef} className="absolute inset-0 z-0 will-change-transform">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Hero" 
            className="w-full h-full object-cover scale-110 animate-[pulse_10s_ease-in-out_infinite]"
          />
        </div>
        
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-black via-black/90 to-transparent/50 pointer-events-none"></div>
        {/* Added overlay grid to hero */}
        <AnimatedBackground variant="grid" className="z-0 opacity-10" />

        <div className="container mx-auto px-6 relative z-10 pt-20">
          <div className="max-w-4xl" ref={heroTextRef}>
            <ScrollReveal>
              <h2 className="text-primary font-bold tracking-[0.3em] uppercase mb-6 flex items-center gap-4">
                <span className="w-16 h-[2px] bg-primary"></span>
                Welcome to X1 Fitness
              </h2>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-black text-white uppercase leading-[0.9] mb-10 italic">
                Transform <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white stroke-white stroke-1">Your Body</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={400}>
              <p className="text-gray-400 text-lg md:text-2xl max-w-xl mb-12 leading-relaxed border-l-2 border-primary pl-6 bg-black/30 backdrop-blur-sm rounded-r-lg py-4">
                Select your health goals and explore exclusive member-only clubs, classes and offers tailored just for you.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={600}>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link to="/contact">
                  <Button variant="primary">Start Your Journey</Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline">Explore Programs</Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="hidden md:block absolute bottom-12 right-12 z-20 animate-float">
          <div className="bg-dark/80 backdrop-blur-md p-8 border border-white/10 rounded-lg shadow-2xl shadow-primary/20">
             <div className="flex gap-8">
               <div className="text-center">
                 <p className="text-5xl font-display font-bold text-white">500<span className="text-primary">+</span></p>
                 <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Active Members</p>
               </div>
               <div className="w-[1px] bg-white/10"></div>
               <div className="text-center">
                 <p className="text-5xl font-display font-bold text-white">24<span className="text-primary">/7</span></p>
                 <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">Access</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Stats Banner */}
      <section className="bg-gray-50 dark:bg-dark-lighter py-24 relative overflow-hidden transition-colors duration-300">
        <AnimatedBackground variant="blobs" />
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
          {[
            { icon: <Activity className="text-primary" size={40} />, label: "Success Stories", value: "2k+" },
            { icon: <Users className="text-primary" size={40} />, label: "Expert Trainers", value: "50+" },
            { icon: <Clock className="text-primary" size={40} />, label: "Working Hours", value: "24/7" },
            { icon: <Trophy className="text-primary" size={40} />, label: "Awards Won", value: "15+" },
          ].map((stat, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="flex flex-col items-center text-center gap-4 group cursor-default">
                <div className="p-6 bg-white dark:bg-black rounded-2xl border border-gray-200 dark:border-white/5 shadow-lg group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.2)] transition-all duration-500 animate-float-delayed" style={{animationDelay: `${idx * 0.5}s`}}>
                  {stat.icon}
                </div>
                <div>
                  <h3 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-2">{stat.value}</h3>
                  <p className="text-gray-600 dark:text-gray-500 text-sm font-bold uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32 bg-white dark:bg-black relative z-10 transition-colors duration-300 overflow-hidden">
        <AnimatedBackground variant="particles" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal className="relative group">
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-primary/30 z-0 transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4"></div>
              <div className="relative overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop" 
                  alt="Trainer" 
                  className="relative z-10 w-full h-[600px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-20"></div>
                <div className="absolute bottom-10 left-10 z-30">
                  <div className="bg-primary/90 backdrop-blur p-6 inline-block">
                     <p className="text-white font-display font-bold text-2xl uppercase italic">"No Pain No Gain"</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            
            <div>
              <ScrollReveal delay={200}>
                <h4 className="text-primary font-bold uppercase tracking-widest mb-4">Who We Are</h4>
                <h2 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white uppercase mb-8 leading-[0.9]">
                  Take Your Health <br/> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-900 dark:from-gray-500 dark:to-white">To The Next Level</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <p className="text-gray-600 dark:text-gray-400 mb-10 leading-loose text-lg">
                  At X1 Fitness, we believe in pushing boundaries. Our facility isn't just a gym; it's a sanctuary for transformation. With cutting-edge equipment and a supportive community, we provide the environment you need to succeed.
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={400}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-12">
                  {['Professional Trainers', 'Modern Equipment', 'Fancy Gym Machines', 'Diet Plans'].map((item, i) => (
                     <div key={item} className="flex items-center gap-4 bg-gray-50 dark:bg-dark-lighter p-4 border-l-2 border-primary">
                       <span className="text-gray-800 dark:text-white font-bold uppercase text-sm tracking-wider">{item}</span>
                     </div>
                  ))}
                </div>

                <Link to="/about">
                  <Button variant="white" className="border-gray-200 dark:border-white">Learn More About Us <ArrowRight className="ml-2 w-4 h-4 inline" /></Button>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-gray-50 dark:bg-dark-lighter relative overflow-hidden z-10 transition-colors duration-300">
        <AnimatedBackground variant="grid" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Our Services</h4>
              <h2 className="text-5xl md:text-6xl font-display font-black text-gray-900 dark:text-white uppercase italic">Push Your Limits</h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Personal Training", img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop", desc: "One-on-one coaching tailored to your specific goals and needs." },
              { title: "Group Classes", img: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop", desc: "High-energy classes led by expert instructors to keep you motivated." },
              { title: "Strength Training", img: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop", desc: "Build muscle and increase strength with our specialized equipment." },
            ].map((service, idx) => (
              <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                <div className="group relative overflow-hidden h-[500px] cursor-pointer border-b-4 border-transparent hover:border-primary transition-colors rounded-lg shadow-xl">
                  <img 
                    src={service.img} 
                    alt={service.title} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity"></div>
                  
                  <div className="absolute bottom-0 left-0 p-10 w-full transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-3xl font-display font-bold text-white uppercase mb-4 group-hover:text-primary transition-colors italic">{service.title}</h3>
                    <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                      {service.desc}
                    </p>
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/20 text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300">
                      <ArrowRight size={20} />
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <ScrollReveal>
              <Link to="/services">
                <Button variant="primary">View All Services</Button>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white dark:bg-black relative z-10 transition-colors duration-300 overflow-hidden">
        <AnimatedBackground variant="blobs" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Testimonials</h4>
              <h2 className="text-5xl md:text-6xl font-display font-black text-gray-900 dark:text-white uppercase italic">What They Say</h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Marcus Rodwell", role: "Bodybuilder", quote: "X1 Fitness changed my entire perspective on training. The atmosphere is unmatched.", rating: 5 },
              { name: "Sarah Jenkins", role: "Crossfit Athlete", quote: "The best equipment in the city. The coaches actually care about your progress.", rating: 5 },
              { name: "David Chen", role: "Member since 2024", quote: "Clean, modern, and hardcore. Exactly what I was looking for in a gym.", rating: 5 }
            ].map((testimonial, idx) => (
              <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                <div className="bg-gray-50 dark:bg-dark-lighter p-10 border border-gray-200 dark:border-white/5 relative group hover:border-primary/50 transition-all duration-300 h-full flex flex-col hover:-translate-y-2 rounded-lg">
                  <div className="absolute -top-6 left-8 bg-primary text-black p-3 rounded-br-lg rounded-tl-lg shadow-[5px_5px_0px_0px_rgba(255,255,255,0.2)]">
                    <Quote size={24} fill="currentColor" />
                  </div>
                  
                  <div className="flex gap-1 mb-6 mt-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-primary fill-primary" />
                    ))}
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8 italic flex-grow">"{testimonial.quote}"</p>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-gray-200 dark:border-white/10">
                    <div className="w-12 h-12 bg-gray-200 dark:bg-white/10 rounded-full flex items-center justify-center font-display font-bold text-xl text-primary border border-gray-300 dark:border-white/5">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-gray-900 dark:text-white font-display font-bold uppercase tracking-wide">{testimonial.name}</h4>
                      <p className="text-primary text-xs uppercase font-bold tracking-widest">{testimonial.role}</p>
                    </div>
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

export default Home;