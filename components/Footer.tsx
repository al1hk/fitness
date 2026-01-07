import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-dark-lighter border-t border-gray-200 dark:border-white/5 pt-16 pb-8 transition-colors duration-300 relative overflow-hidden">
      <AnimatedBackground variant="grid" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-2xl font-display font-bold tracking-tighter text-gray-900 dark:text-white">
                X1 <span className="text-primary">FITNESS</span>
              </span>
            </Link>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              Transform your body and mind with our state-of-the-art facilities and expert trainers. Join the X1 revolution today.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Facebook, href: "#" }
              ].map(({ Icon, href }, idx) => (
                <a 
                  key={idx}
                  href={href} 
                  className="w-10 h-10 bg-gray-200 dark:bg-white/5 flex items-center justify-center rounded-full text-gray-700 dark:text-white group relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                >
                  <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Icon size={18} className="relative z-10 group-hover:text-white group-hover:scale-110 group-hover:rotate-[360deg] transition-all duration-500 ease-out" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-display font-bold text-lg uppercase mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Contact', 'Blog'].map((item) => (
                <li key={item}>
                  <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors text-sm hover:translate-x-1 inline-block duration-200">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-display font-bold text-lg uppercase mb-6">Programs</h3>
            <ul className="space-y-4">
              {['Bodybuilding', 'Cardio & Fitness', 'Crossfit', 'Yoga & Stretch', 'Personal Training'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary transition-colors text-sm hover:translate-x-1 inline-block duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-gray-900 dark:text-white font-display font-bold text-lg uppercase mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-600 dark:text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Iron Street, Muscle District,<br />New York, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-600 dark:text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>contact@x1fitness.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} X1 Fitness. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;