import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, Instagram, Linkedin, Twitter, Link as LinkIcon } from 'lucide-react';
import { footerData } from '../mock/data';

const iconMap = {
  Mail, Phone, Instagram, Linkedin, Twitter, Link: LinkIcon
};

const Footer = () => {
  const Icon = ({ name, ...props }) => {
    const IconComponent = iconMap[name];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/ydlf-logo.png" alt="YDLF Logo" className="footer-logo-image" />
            <p className="footer-tagline">{footerData.tagline}</p>
            <p className="footer-description">{footerData.description}</p>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-heading">Quick Links</h4>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/programs" className="footer-link">Programs</Link>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/partnerships" className="footer-link">Partnerships</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="contact-item">
              <Icon name="Mail" className="h-4 w-4" />
              <span>{footerData.contact.email}</span>
            </div>
            <div className="contact-item">
              <Icon name="Phone" className="h-4 w-4" />
              <span>{footerData.contact.phone}</span>
            </div>
          </div>
          
          <div className="footer-social">
            <h4 className="footer-heading">Connect With Us</h4>
            <div className="social-links">
              {footerData.social.map((social, index) => (
                <a key={index} href={social.url} className="social-link" aria-label={social.platform}>
                  <Icon name={social.icon} className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p className="copyright">{footerData.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
