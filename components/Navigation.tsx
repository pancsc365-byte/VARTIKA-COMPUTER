import React, { useState } from 'react';
import { ViewState } from '../types';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems: { label: string; value: ViewState }[] = [
    { label: 'HOME', value: 'HOME' },
    { label: 'COURSES', value: 'COURSES' },
    { label: 'FEE & OFFERS', value: 'OFFERS' },
    { label: 'STUDENT LOGIN', value: 'STUDENT_LOGIN' },
    { label: 'VERIFY CERTIFICATE', value: 'CERTIFICATE_VERIFY' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-shrink-0 cursor-pointer"
            onClick={() => onChangeView('HOME')}
          >
            <h1 className="font-orbitron font-black text-2xl md:text-3xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 text-3d hover:scale-105 transition-transform duration-300">
              VARTIKA
              <span className="block text-sm md:text-base font-rajdhani font-bold text-white tracking-[0.3em] text-glow mt-1">
                COMPUTER EDUCATION
              </span>
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => onChangeView(item.value)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    currentView === item.value
                      ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Admin Login Button - Top Right */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onChangeView('ADMIN_LOGIN')}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg hover:shadow-red-500/50 transition-all border border-red-400"
            >
              <ShieldCheck size={18} />
              ADMIN LOGIN
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass-panel"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onChangeView(item.value);
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-700"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => {
                onChangeView('ADMIN_LOGIN');
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-gray-700"
            >
              ADMIN LOGIN
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};