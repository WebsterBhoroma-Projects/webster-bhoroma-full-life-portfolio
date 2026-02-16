
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Awards', href: '#awards' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-6 flex justify-between items-center max-w-7xl">
          <a href="#home" className={`text-2xl font-black transition-colors duration-300 ${
            isScrolled || isMobileMenuOpen ? 'text-primary' : 'text-white'
          }`}>
            WB.
          </a>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-semibold tracking-wide transition-all duration-300 hover:text-accent relative group ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <a
              href="https://github.com/WebsterBhoroma-Projects/portfolio/blob/main/WEBSTER%20BHOROMA.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-secondary text-white px-6 py-2.5 rounded-full font-bold flex items-center transition-all duration-300 shadow-md hover:shadow-xl active:scale-95"
            >
              <i className="fas fa-file-download mr-2"></i>
              Download CV
            </a>
          </div>

          {/* Mobile Toggle Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden text-2xl p-2 rounded-lg transition-colors focus:ring-2 focus:ring-accent ${
              isScrolled || isMobileMenuOpen ? 'text-primary bg-gray-100' : 'text-white bg-white/10'
            }`}
            aria-label="Toggle menu"
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-white md:hidden transition-transform duration-500 ease-in-out transform ${
        isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6 text-center overflow-y-auto pt-20">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-3xl font-bold text-primary hover:text-secondary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://github.com/WebsterBhoroma-Projects/portfolio/blob/main/WEBSTER%20BHOROMA.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-xl shadow-lg flex items-center justify-center gap-3"
          >
            <i className="fas fa-file-download"></i>
            Download CV
          </a>
          <div className="pt-8 pb-12 flex gap-6 text-2xl text-secondary">
            <a href="mailto:bhoromawebster@gmail.com"><i className="fas fa-envelope"></i></a>
            <a href="https://github.com/WebsterBhoroma-Projects"><i className="fab fa-github"></i></a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
