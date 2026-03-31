import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo1 from '../assets/logo1.png'


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Custom nav items (max 5 as per rules, no generic names)
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Platform', path: '/platform' },
    { name: 'Insights', path: '/insights' },
    { name: 'Reach Us', path: '/reach-us' },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <header className="w-full font-sans border-b border-gray-100 bg-white relative z-50">
      {/* Main Navbar */}
      <div className="py-5 px-6 lg:px-12 flex justify-between items-center max-w-7xl mx-auto">

        {/* Logo Area with Full Company Name */}
        <Link to="/" className="flex items-center gap-2">
        <img src={logo1} className='h-13' alt="" />
          <div className='flex flex-col z-[60] group relative'>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-extrabold text-[#222B52] tracking-tight">IQUBE</span>
              <span className="w-2 h-2 rounded-full bg-[#FA6A2E] mb-1"></span>
            </div>
            <span className="text-[8.5px] sm:text-[10px] text-gray-400 font-bold uppercase tracking-[0.15em] mt-[-2px] group-hover:text-gray-600 transition-colors">
              Consulting (OPC) Private Limited
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navItems.map((item, index) => (
            <React.Fragment key={item.name}>
              <Link
                to={item.path}
                className="text-gray-600 text-sm font-semibold hover:text-[#222B52] transition-colors uppercase tracking-wider relative group"
              >
                {item.name}
                {/* Minimalist underline hover effect */}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#222B52] transition-all duration-300 group-hover:w-full"></span>
              </Link>
              {/* Subtle separator */}
              {index < navItems.length - 1 && (
                <span className="text-gray-300 text-xs font-light">|</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Mobile Menu Toggle Button */}
        <button
          className="md:hidden text-[#222B52] focus:outline-none z-[60]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={32} strokeWidth={1.5} /> : <Menu size={32} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Navigation - Sleek Full-Screen Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden fixed inset-0 w-full h-screen bg-white z-50 flex flex-col pt-24 px-8"
          >
            <nav className="flex flex-col space-y-8 mt-10">
              {navItems.map((item, index) => (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  key={item.name}
                >
                  <Link
                    to={item.path}
                    className="text-[#222B52] text-3xl font-extrabold uppercase tracking-widest hover:text-[#FA6A2E] transition-colors block"
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Minimalist Mobile Footer Info */}
            <div className="mt-auto mb-12">
              <p className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                Iqube Consulting
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Tirupattur, Tamil Nadu
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;