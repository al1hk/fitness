import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Dumbbell, Sun, Moon } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Initialize Theme
    // Priority: LocalStorage > Default to DARK (Black/Red)
    if (localStorage.theme === 'light') {
      document.documentElement.classList.remove('dark');
      setTheme('light');
    } else {
      // Default to dark for any other case (including no preference found)
      document.documentElement.classList.add('dark');
      setTheme('dark');
      if (!('theme' in localStorage)) {
        localStorage.theme = 'dark';
      }
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setTheme('dark');
    }
  };

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  // Navbar Style Logic: 
  // Scrolled: White (Light Mode) / Black (Dark Mode) background, Text adapts.
  // Top: Transparent background. Text White (Assuming all pages have dark heroes).
  
  const navbarClasses = `fixed w-full z-50 transition-all duration-300 ${
    scrolled 
      ? 'bg-white/90 dark:bg-black/90 backdrop-blur-md py-4 border-b border-gray-200 dark:border-white/10 shadow-sm' 
      : 'bg-transparent py-6'
  }`;

  const textColorClass = scrolled 
    ? 'text-gray-900 dark:text-white' 
    : 'text-white'; // Always white at top due to dark heroes

  const linkInactiveClass = scrolled
    ? 'text-gray-600 dark:text-gray-300'
    : 'text-gray-300';

  return (
    <nav className={navbarClasses}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className={`flex items-center gap-2 group ${textColorClass}`}>
          <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-2xl font-display font-bold tracking-tighter">
            X1 <span className="text-primary">FITNESS</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-bold tracking-widest uppercase relative group overflow-hidden ${
                location.pathname === link.path ? 'text-primary' : linkInactiveClass
              }`}
            >
              <span className="relative z-10 transition-colors group-hover:text-primary duration-300">{link.name}</span>
              <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300 ${location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
            </Link>
          ))}
          
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full transition-colors hover:bg-gray-200/20 ${textColorClass}`}
            aria-label="Toggle Dark Mode"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle & Theme */}
        <div className="md:hidden flex items-center gap-4">
           <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full transition-colors ${textColorClass}`}
          >
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>

          <button
            className={`${textColorClass} hover:text-primary transition-colors`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-10 transition-transform duration-500 md:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className="text-4xl font-display font-bold uppercase text-gray-900 dark:text-white hover:text-primary transition-all hover:scale-110"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;