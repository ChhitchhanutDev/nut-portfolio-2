import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, Menu, X, Sun, Moon } from 'lucide-react';
import { personal } from './Hero';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

interface NavbarProps {
  isDark: boolean;
  toggleDarkMode: () => void;
}

const Navbar = ({ isDark, toggleDarkMode }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl transition-all duration-300 rounded-full px-6 py-3 flex items-center justify-between ${
        isScrolled ? 'glass-morphism py-4 shadow-lg' : 'bg-white/50 backdrop-blur-sm dark:bg-slate-900/50'
      }`}
    >
      <div className="flex items-center gap-2">
        <span className="font-bold text-brand text-lg tracking-tight">
          {personal.fullName.split(' ')[0]}
          <span className="text-text-main dark:text-slate-100 ml-1">{personal.fullName.split(' ')[1]}</span>
        </span>
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href}
            className="text-sm font-medium text-text-muted dark:text-slate-400 hover:text-brand dark:hover:text-brand transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={toggleDarkMode}
          className="flex items-center gap-2 p-2 px-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-text-muted dark:text-slate-400"
          title="Toggle Theme"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          <span className="text-xs font-accent font-semibold uppercase tracking-wider hidden md:block">
            {isDark ? 'Light' : 'Dark'}
          </span>
        </button>
        <a 
          href="/Chhitchhanut-Nang-CV.pdf" 
          download="Chhitchhanut-Nang-CV.pdf"
          className="hidden md:flex items-center gap-2 bg-brand text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-brand/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          <Download size={16} />
          CV
        </a>
        <button 
          className="md:hidden text-text-main dark:text-slate-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 mt-4 p-6 glass-morphism rounded-3xl md:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-text-main dark:text-slate-100 py-2 border-b border-slate-100 dark:border-slate-800 last:border-0"
                >
                  {link.name}
                </a>
              ))}
              <a href="/Chhitchhanut-Nang-CV.pdf" download="Chhitchhanut-Nang-CV.pdf" className="bg-brand text-white w-full py-3 rounded-2xl flex items-center justify-center gap-2 font-bold">
                <Download size={18} /> Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
