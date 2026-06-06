import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe, Library } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'ÉDITORIAL', path: '/' },
    { name: 'COLLECTIONS', path: '/categories' },
    { name: 'NOTRE HISTOIRE', path: '/a-propos' },
  ];

  const currentPath = location.pathname;

  return (
    <header className="sticky top-0 z-50 bg-[#0C0C0C]/90 backdrop-blur-md border-b border-[#2D4A3E]/20 text-[#F7F3EC] w-full" id="header-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo - Cormorant Garamond */}
          <div className="flex-1 flex justify-start items-center">
            <Link to="/" className="group flex flex-col focus:outline-none">
              <span className="font-serif text-2xl tracking-[0.25em] text-[#F7F3EC] group-hover:text-[#C9A84C] transition-colors duration-300">
                NOIR ATELIER
              </span>
              <span className="font-mono text-[9px] tracking-[0.4em] text-[#C9A84C] font-semibold">
                AFROFUTURIST MENSWEAR
              </span>
            </Link>
          </div>

          {/* Nav Links - Desktop */}
          <nav className="hidden md:flex space-x-12">
            {links.map((link) => {
              const active = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-mono text-xs tracking-[0.2em] relative py-2 transition-colors duration-300 focus:outline-none ${
                    active ? 'text-[#C9A84C]' : 'text-[#6E6E73] hover:text-[#F7F3EC]'
                  }`}
                >
                  {link.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C9A84C]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Sub-actions */}
          <div className="hidden md:flex flex-1 items-center justify-end space-x-6 text-xs font-mono tracking-[0.1em] text-[#6E6E73]">
            <span className="flex items-center gap-1 hover:text-[#F7F3EC] transition-colors cursor-pointer">
              <Globe className="w-3 h-3 text-[#C9A84C]" /> INT / FR
            </span>
            <span className="border-l border-[#2D4A3E]/30 pl-4">N° 17</span>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-[#F7F3EC] hover:text-[#C9A84C] transition-colors duration-300 focus:outline-none"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#0C0C0C] border-b border-[#2D4A3E]/30 overflow-hidden"
            id="mobile-drawer"
          >
            <div className="px-4 pt-4 pb-8 space-y-6 flex flex-col justify-center items-center">
              {links.map((link) => {
                const active = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`font-mono text-sm tracking-[0.25em] py-2 w-full text-center ${
                      active ? 'text-[#C9A84C]' : 'text-[#6E6E73] hover:text-[#F7F3EC]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="pt-6 w-full text-center border-t border-[#2D4A3E]/20 flex flex-col items-center gap-3">
                <span className="text-xs font-mono text-[#6E6E73] flex items-center justify-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-[#C9A84C]" /> VERSION FRANÇAISE
                </span>
                <span className="text-[10px] font-mono text-[#6E6E73]">EDITION 2026 ・ NOIR ATELIER</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
