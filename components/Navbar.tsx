
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-sm">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`}>ARCHILUX</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-sm tracking-wide">
          <a href="#" className="hover:text-blue-600 transition-colors">HOMES</a>
          <a href="#" className="hover:text-blue-600 transition-colors">COMMUNITIES</a>
          <a href="#" className="hover:text-blue-600 transition-colors">DESIGN</a>
          <a href="#" className="hover:text-blue-600 transition-colors">RESOURCES</a>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full hover:bg-slate-800 transition-all active:scale-95">
            FIND YOUR HOME
          </button>
        </div>

        <button className="md:hidden text-slate-900">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
