import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWingsDropdownOpen, setIsWingsDropdownOpen] = useState(false);
  const [isMobileWingsOpen, setIsMobileWingsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsWingsDropdownOpen(false);
    setIsMobileWingsOpen(false);
  }, [location]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Resources', path: '/programs' },
    { name: 'About Us', path: '/about' },
    { name: 'Partnerships', path: '/partnerships' },
    { name: 'Take Action', path: '/take-action' }
  ];

  const wingsItems = [
    { name: 'Administrative Wing', path: '/wings/administrative' },
    { name: 'Social Impact Wing', path: '/wings/social-impact' }
  ];

  const isActive = (path) => location.pathname === path;
  const isWingsActive = () => location.pathname.startsWith('/wings');

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        <Link to="/" className="logo-container">
          <img src="/ydlf-logo.png" alt="YDLF Logo" className="logo-image" />
          <span className="logo-name">Youth Digital Literacy Foundation</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${isActive(item.path) ? 'nav-link-active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
          
          {/* Wings Dropdown */}
          <div 
            className="wings-dropdown-container"
            onMouseEnter={() => setIsWingsDropdownOpen(true)}
            onMouseLeave={() => setIsWingsDropdownOpen(false)}
          >
            <button className={`nav-link wings-trigger ${isWingsActive() ? 'nav-link-active' : ''}`}>
              Wings
              <ChevronDown className={`chevron-icon ${isWingsDropdownOpen ? 'chevron-open' : ''}`} />
            </button>
            
            <div className={`wings-dropdown-menu ${isWingsDropdownOpen ? 'wings-dropdown-visible' : ''}`}>
              {wingsItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`wings-dropdown-item ${isActive(item.path) ? 'wings-dropdown-item-active' : ''}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          <Link
            to="/contact"
            className={`nav-link ${isActive('/contact') ? 'nav-link-active' : ''}`}
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'mobile-nav-open' : ''}`}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`mobile-nav-link ${isActive(item.path) ? 'mobile-nav-link-active' : ''}`}
          >
            {item.name}
          </Link>
        ))}
        
        {/* Mobile Wings Section */}
        <div className="mobile-wings-section">
          <button
            className={`mobile-nav-link mobile-wings-trigger ${isWingsActive() ? 'mobile-nav-link-active' : ''}`}
            onClick={() => setIsMobileWingsOpen(!isMobileWingsOpen)}
          >
            Wings
            <ChevronDown className={`chevron-icon ${isMobileWingsOpen ? 'chevron-open' : ''}`} />
          </button>
          
          {isMobileWingsOpen && (
            <div className="mobile-wings-submenu">
              {wingsItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-wings-link ${isActive(item.path) ? 'mobile-wings-link-active' : ''}`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
        
        <Link
          to="/contact"
          className={`mobile-nav-link ${isActive('/contact') ? 'mobile-nav-link-active' : ''}`}
        >
          Contact
        </Link>
      </div>
    </header>
  );
};

export default Header;
