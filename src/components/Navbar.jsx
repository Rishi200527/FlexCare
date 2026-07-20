import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={handleLinkClick}>
          <img src="/flexcare-logo.png" alt="FlexCare logo" className="navbar-logo-img" />
          <div className="logo-text">
            <span className="logo-brand">FlexCare</span>
            <span className="logo-sub">ECHS Army Hospital, Perinthalmanna</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="navbar-links">
          <a href="#home" className="nav-link">Home</a>
          <a href="#about" className="nav-link">About</a>
          <a href="#exercises" className="nav-link">Exercise Library</a>
          <a href="#booking" className="nav-link">Book Session</a>
          <a href="#contact" className="nav-link">Contact</a>
          <a href="#booking" className="btn btn-primary btn-nav">Book Now</a>
        </div>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle Menu">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer glass-panel-dark ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          <a href="#home" className="mobile-nav-link" onClick={handleLinkClick}>Home</a>
          <a href="#about" className="mobile-nav-link" onClick={handleLinkClick}>About</a>
          <a href="#exercises" className="mobile-nav-link" onClick={handleLinkClick}>Exercise Library</a>
          <a href="#booking" className="mobile-nav-link" onClick={handleLinkClick}>Book Session</a>
          <a href="#contact" className="mobile-nav-link" onClick={handleLinkClick}>Contact</a>
          <a href="#booking" className="btn btn-primary" onClick={handleLinkClick}>Book Now</a>
        </div>
      </div>
    </nav>
  );
}
