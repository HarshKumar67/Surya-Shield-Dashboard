import React, { useState } from 'react';
import { Menu, X, ShieldCheck, Sun } from 'lucide-react';
import { COLORS, SECTION_IDS } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', id: SECTION_IDS.dashboard },
    { label: 'Performance', id: SECTION_IDS.performance },
    { label: 'Analytics', id: SECTION_IDS.analytics },
    { label: 'Maintenance', id: SECTION_IDS.maintenance },
    { label: 'Impact', id: SECTION_IDS.impact },
    { label: 'About', id: SECTION_IDS.about },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection(SECTION_IDS.dashboard)}>
            <div className="relative">
              <ShieldCheck size={36} color={COLORS.secondary} strokeWidth={2} />
              <div className="absolute top-0 right-0 -mt-1 -mr-1">
                <Sun size={16} color={COLORS.primary} fill={COLORS.primary} />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tight text-gray-900 leading-none">
                Surya<span style={{ color: COLORS.primary }}>Shield</span>
              </span>
              <span className="text-xs font-medium text-gray-500 tracking-wide uppercase mt-1">
                Smart Infrastructure
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-sm font-medium text-gray-700 hover:text-[#0F4C5C] transition-colors relative group py-2"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#F4A300] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200" />
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-gray-900 focus:outline-none"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-4 text-base font-medium text-gray-700 hover:text-[#0F4C5C] hover:bg-gray-50 border-l-4 border-transparent hover:border-[#F4A300]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;