
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { label: 'Berita', path: '/berita' },
    { label: 'Pengumuman', path: '/pengumuman' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#eaf0ed]">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3" onClick={() => setIsMenuOpen(false)}>
            <div className="flex items-center justify-center size-10 rounded-full bg-primary text-white shrink-0">
              <span className="material-symbols-outlined">local_florist</span>
            </div>
            <div className="overflow-hidden">
              <h1 className="text-primary text-xl font-bold leading-tight tracking-tight whitespace-nowrap">Kelurahan Wujil</h1>
              <p className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">KABUPATEN SEMARANG</p>
            </div>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`${
                  isActive(link.path) ? 'text-primary font-bold' : 'text-gray-700 font-semibold'
                } hover:text-primary text-base transition-colors relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[2px] after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left ${isActive(link.path) ? 'after:scale-x-100' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button aria-label="Search" className="hidden sm:flex items-center justify-center p-2 rounded-full text-primary hover:bg-secondary transition-colors">
              <span className="material-symbols-outlined text-[28px]">search</span>
            </button>
            <button className="hidden md:flex min-w-[100px] items-center justify-center rounded-full h-11 px-6 bg-primary text-white text-base font-bold hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
              Masuk
            </button>
            
            {/* Mobile Menu Toggle */}
            <button 
              onClick={toggleMenu}
              className="md:hidden p-2 text-primary hover:bg-secondary rounded-full transition-colors z-50"
              aria-label="Toggle Menu"
            >
              <span className="material-symbols-outlined text-3xl">
                {isMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white transition-all duration-300 md:hidden ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="flex flex-col h-full pt-24 px-8 gap-8">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`text-2xl font-bold flex items-center justify-between ${
                  isActive(link.path) ? 'text-primary' : 'text-gray-800'
                }`}
              >
                {link.label}
                <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            ))}
          </div>
          <div className="mt-auto pb-12 flex flex-col gap-4">
            <button className="w-full py-4 rounded-2xl bg-primary text-white text-lg font-bold">
              Masuk
            </button>
            <p className="text-center text-sm text-gray-500 font-medium">
              Portal Resmi Kelurahan Wujil
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
