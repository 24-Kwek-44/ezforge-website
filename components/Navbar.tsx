"use client";

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Only show transparent navbar on home page
  const isHomePage = currentPage === 'home';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: 'home' },
    { name: 'About', path: 'about' },
    { name: 'Services', path: 'services' },
    { name: 'Portfolio', path: 'portfolio' },
    { name: 'Clients', path: 'clients' },
    { name: 'Contact', path: 'contact' },
  ];

  // Determine if navbar should have white background
  const hasWhiteBackground = !isHomePage || isScrolled;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hasWhiteBackground ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      style={{ height: '80px' }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 h-full flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="w-10 h-10 bg-[#363E92] rounded-lg flex items-center justify-center">
            <span className="text-white" style={{ fontSize: '20px', fontFamily: 'Poppins' }}>
              E
            </span>
          </div>
          <span
            className={`transition-colors ${
              hasWhiteBackground ? 'text-[#363E92]' : 'text-white'
            }`}
            style={{ fontSize: '20px', fontFamily: 'Poppins' }}
          >
            EzForge
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => onNavigate(link.path)}
              className={`transition-colors hover:text-[#363E92] ${
                currentPage === link.path
                  ? 'text-[#363E92]'
                  : hasWhiteBackground
                  ? 'text-black'
                  : 'text-white'
              }`}
              style={{ fontSize: '16px' }}
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => onNavigate('contact')}
            className="bg-[#363E92] text-white hover:bg-[#2d3278] transition-all duration-200 hover:scale-105"
            style={{
              padding: '12px 24px',
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(54, 62, 146, 0.12)',
            }}
          >
            Get a Quote
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={hasWhiteBackground ? 'text-black' : 'text-white'} size={24} />
          ) : (
            <Menu className={hasWhiteBackground ? 'text-black' : 'text-white'} size={24} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  onNavigate(link.path);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2 rounded-lg transition-colors ${
                  currentPage === link.path
                    ? 'bg-[#363E92] text-white'
                    : 'text-black hover:bg-gray-100'
                }`}
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => {
                onNavigate('contact');
                setIsMobileMenuOpen(false);
              }}
              className="bg-[#363E92] text-white hover:bg-[#2d3278] w-full"
            >
              Get a Quote
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
