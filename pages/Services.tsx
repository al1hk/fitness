import React from 'react';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import { Check, Dumbbell, Activity, Waves, Swords, Zap, Flame, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';

const Services: React.FC = () => {
  const services = [
    { title: "Strength Training", icon: <Dumbbell strokeWidth={1.5} />, desc: "Free weights, power racks, and resistance machines." },
    { title: "Cardio Zone", icon: <Activity strokeWidth={1.5} />, desc: "Treadmills, ellipticals, and bikes with screens." },
    { title: "Functional Fitness", icon: <Flame strokeWidth={1.5} />, desc: "Turf area, kettlebells, and battle ropes." },
    { title: "Boxing Studio", icon: <Swords strokeWidth={1.5} />, desc: "Heavy bags, speed bags, and sparring ring." },
    { title: "Yoga & Pilates", icon: <Waves strokeWidth={1.5} />, desc: "Quiet studio for flexibility and mindfulness." },
    { title: "Recovery", icon: <Zap strokeWidth={1.5} />, desc: "Cryotherapy and infrared saunas." },
  ];

  const plans = [
    {
      name: "Basic",
      price: "29",
      features: ["Access to Gym Floor", "Locker Room Access", "1 Free Training Session", "Free WiFi"],
      active: false
    },
    {
      name: "Pro",
      price: "59",
      features: ["All Basic Features", "Unlimited Group Classes", "Sauna Access", "Nutrition Guide"],
      active: true
    },
    {
      name: "Elite",
      price: "99",
      features: ["All Pro Features", "Unlimited Personal Training", "Massage Therapy", "Exclusive Lounge"],
      active: false
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-black overflow-hidden">
       {/* Header */}
       <div className="bg-dark-lighter py-32 border-b border-white/5 relative overflow-hidden">
        <AnimatedBackground variant="grid" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
        {/* Animated Header Blob */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/20 blur-[120px] rounded-full animate-pulse"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10 pt-10">
          <ScrollReveal>
            <h1 className="text-6xl md:text-8xl font-display font-black text-white uppercase mb-8 italic tracking-tight">Our Services</h1>
            <p className="text-gray-400 text-xl max-w-2xl mx-auto font-light">
              Choose the plan that fits your lifestyle. Whether you are a beginner or a pro athlete, we have everything you need.
            </p>
          </ScrollReveal>
        </div>
      </div>

      {/* Services Grid */}
      <section className="py-24 container mx-auto px-6 relative">
        <AnimatedBackground variant="blobs" />
        {/* Additional Rotating Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-gray-200/40 dark:border-white/5 rounded-full animate-spin-slow pointer-events-none z-0"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-dashed border-primary/10 rounded-full animate-spin-reverse-slow pointer-events-none z-0"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {services.map((item, idx) => (
            <ScrollReveal key={idx} delay={idx * 100}>
              <div className="bg-gray-50/80 dark:bg-dark-lighter/80 backdrop-blur-sm p-10 border border-black/5 dark:border-white/5 hover:border-primary transition-all duration-300 group hover:-translate-y-2 rounded-lg shadow-sm hover:shadow-lg dark:shadow-none h-full">
                <div className="text-5xl mb-8 text-gray-400 dark:text-gray-500 group-hover:text-primary group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ease-out inline-block">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 48 })}
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 dark:text-white uppercase mb-4 italic">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed group-hover:text-gray-900 dark:group-hover:text-gray-300 transition-colors">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-gray-100 dark:bg-gradient-to-b dark:from-dark-lighter dark:to-black relative transition-colors duration-300 overflow-hidden">
        <AnimatedBackground variant="particles" />
        
        {/* Additional Big Blobs */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-blob" style={{animationDelay: '2s'}}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h2 className="text-5xl font-display font-black text-gray-900 dark:text-white uppercase italic">Membership Plans</h2>
              <p className="text-primary mt-4 uppercase tracking-[0.2em] font-bold">No Hidden Fees. Cancel Anytime.</p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, idx) => (
              <ScrollReveal key={idx} delay={idx * 150} className="h-full">
                <div 
                  className={`relative p-10 flex flex-col h-full transition-transform duration-500 hover:scale-105 rounded-xl ${
                    plan.active 
                      ? 'bg-primary text-white shadow-[0_0_30px_rgba(220,38,38,0.3)] z-10 scale-105' 
                      : 'bg-white dark:bg-dark-lighter text-gray-900 dark:text-white border border-gray-200 dark:border-white/10'
                  }`}
                >
                  {plan.active && (
                    <div className="absolute top-0 right-0 bg-black text-white text-xs font-bold px-4 py-2 uppercase tracking-wider rounded-bl-lg">
                      Best Value
                    </div>
                  )}
                  <h3 className="text-3xl font-display font-black uppercase mb-2 italic">{plan.name}</h3>
                  <div className={`flex items-baseline mb-10 border-b pb-8 ${plan.active ? 'border-white/20' : 'border-gray-200 dark:border-white/10'}`}>
                    <span className="text-6xl font-black">${plan.price}</span>
                    <span className={`ml-2 text-sm font-bold uppercase tracking-wider ${plan.active ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>/ month</span>
                  </div>

                  <ul className="flex-1 space-y-6 mb-10">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-4">
                        <div className={`p-1 rounded-full ${plan.active ? 'bg-black text-primary' : 'bg-primary text-white'}`}>
                           <Check size={14} strokeWidth={4} />
                        </div>
                        <span className="text-sm font-bold uppercase tracking-wide">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact">
                    <Button 
                      variant={plan.active ? 'white' : 'primary'} 
                      fullWidth 
                      className={plan.active ? "text-primary hover:text-black shadow-none border-transparent" : "w-full"}
                    >
                      Choose Plan
                    </Button>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;