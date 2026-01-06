'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Building2, Home, Settings, Menu, X } from 'lucide-react';
import { GlassButton } from '@/components/glass/glass-button';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: 'Hotel Development', href: '#hotel-development', icon: <Building2 className="w-4 h-4" /> },
  { label: 'Affordable Housing', href: '#affordable-housing', icon: <Home className="w-4 h-4" /> },
  { label: 'Property Management', href: '#property-management', icon: <Settings className="w-4 h-4" /> },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass-header transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center transition-transform group-hover:rotate-90">
              <Building2 className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-gradient">HIG Companies</span>
              <span className="text-xs text-muted-foreground">Built for Growth. Driven by Results.</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <GlassButton variant="ghost" className="flex items-center space-x-2">
                  {item.icon}
                  <span>{item.label}</span>
                </GlassButton>
              </Link>
            ))}
            <Link href="/contact">
              <GlassButton variant="default">Contact Us</GlassButton>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-accent/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-4 animate-fade-in-up">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 px-4 py-3 rounded-lg hover:bg-accent/10 transition-colors text-foreground"
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="pt-2">
              <GlassButton variant="default" className="w-full">
                Contact Us
              </GlassButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
