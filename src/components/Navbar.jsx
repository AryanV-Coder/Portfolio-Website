import React, { useState, useEffect, useMemo } from 'react';
import ashokaChakra from '../assets/ashok_chakra.png';
import './Navbar.css';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = useMemo(() => [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'journey', label: 'Journey' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' }
  ], []);

  useEffect(() => {
    const handleScroll = () => {
      // Add background when scrolled
      setIsScrolled(window.scrollY > 50);

      // Detect active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Navbar height offset
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo/Brand */}
          <div className="navbar-brand" onClick={() => scrollToSection('home')}>
            <div className="chakra-emblem" aria-hidden="true">
              <span className="chakra-orbit-ring"></span>
              <span className="chakra-core">
                <img src={ashokaChakra} alt="" className="chakra-img" />
              </span>
            </div>
            <div className="brand-identity">
              <span className="brand-text">Aryan Varshney</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="desktop-menu-wrap">
            <div className="navbar-menu desktop-menu">
              {navItems.slice(0, -1).map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                >
                  <span className="nav-dot" aria-hidden="true"></span>
                  <span className="nav-label">{item.label}</span>
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollToSection('contact')}
              className={`nav-cta ${activeSection === 'contact' ? 'active' : ''}`}
            >
              <span className="nav-cta-pulse" aria-hidden="true"></span>
              <span>Contact</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Backdrop */}
        {isMobileMenuOpen && (
          <div
            className="mobile-menu-backdrop"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-header">
            <span className="mobile-menu-title">Navigate</span>
            <span className="mobile-menu-accent"></span>
          </div>
          <div className="mobile-menu-grid">
            {navItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
              >
                <span className="mobile-nav-index">0{idx + 1}</span>
                <span className="nav-label">{item.label}</span>
                <span className="mobile-nav-dot" aria-hidden="true"></span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="navbar-spacer"></div>
    </>
  );
};

export default Navbar;
