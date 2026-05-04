import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programme', path: '/programme' },
    { name: 'Speakers', path: '/speakers' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-blue rounded-lg flex items-center justify-center text-brand-gold font-bold text-xl">
              M
            </div>
            <div>
              <span className="block font-display font-bold text-lg leading-tight">MIHA ICE '26</span>
              <span className="block text-[10px] text-slate-500 uppercase tracking-widest">Kuala Lumpur, Malaysia</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`hover:text-brand-blue transition-colors ${
                  location.pathname === link.path ? 'text-brand-blue font-bold underline decoration-2 underline-offset-8' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/register" className="btn-primary text-center">Register Now</Link>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            {isNavOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isNavOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4 font-medium text-slate-600">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block ${location.pathname === link.path ? 'text-brand-blue font-bold' : ''}`}
                  onClick={() => setIsNavOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/register" className="w-full btn-primary mt-4 inline-block text-center" onClick={() => setIsNavOpen(false)}>Register Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
