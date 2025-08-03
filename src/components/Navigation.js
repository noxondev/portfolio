import React, { useState, useEffect, useCallback } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import useScrollSpy from '../hooks/useScrollSpy';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(['about', 'projects', 'skills', 'contact']);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = useCallback((href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  }, []);

  const navItems = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  const NavLink = ({ item }) => (
    <button
      onClick={() => scrollToSection(item.href)}
      className={`relative px-3 py-2 text-sm font-medium font-inter transition-all duration-200 hover:text-orange-primary group ${
        activeSection === item.id ? 'text-orange-primary' : 'text-secondary'
      }`}
    >
      {item.name}
      <span className={`absolute left-0 bottom-0 h-0.5 w-full bg-gradient-to-r from-orange-primary to-orange-secondary transition-transform duration-300 transform ${
        activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
      }`} />
    </button>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-surface-elevated/95 backdrop-blur-md border-b border-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-bold font-space-grotesk bg-gradient-to-r from-foreground to-muted-foreground dark:from-white dark:to-gray-300 bg-clip-text text-transparent hover:from-orange-primary hover:to-orange-secondary transition-all duration-300"
            aria-label="Scroll to top"
          >
            Noxon
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink key={item.id} item={item} />
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 pl-3 border-l border-border">
              <a
                href="https://github.com"
                aria-label="GitHub"
                className="text-muted hover:text-orange-primary transition"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                className="text-muted hover:text-orange-primary transition"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <button
                aria-label="Contact"
                onClick={() => scrollToSection('#contact')}
                className="text-muted hover:text-orange-primary transition"
              >
                <Mail className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-muted hover:text-orange-primary transition"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden bg-surface-elevated/98 backdrop-blur-md border-t border-border shadow-lg">
            <div className="py-4 px-4 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.href)}
                  className={`block w-full text-left px-3 py-2 text-base font-inter font-medium transition ${
                    activeSection === item.id ? 'text-orange-primary' : 'text-secondary'
                  } hover:text-orange-primary`}
                >
                  {item.name}
                </button>
              ))}
              <div className="flex gap-4 mt-4 pt-3 border-t border-border">
                <a
                  href="https://github.com"
                  aria-label="GitHub"
                  className="text-muted hover:text-orange-primary transition"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  aria-label="LinkedIn"
                  className="text-muted hover:text-orange-primary transition"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <button
                  aria-label="Contact"
                  onClick={() => scrollToSection('#contact')}
                  className="text-muted hover:text-orange-primary transition"
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
