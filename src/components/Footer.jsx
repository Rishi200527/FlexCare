import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const links = {
    'Quick Links': [
      { label: 'Home', href: '#home' },
      { label: 'About', href: '#about' },
      { label: 'Exercise Library', href: '#exercises' },
      { label: 'Book Session', href: '#booking' },
      { label: 'Contact', href: '#contact' },
    ],
    'Services': [
      { label: 'General Assessment', href: '#booking' },
      { label: 'Online Therapy', href: '#booking' },
      { label: 'Home Visit', href: '#booking' },
      { label: 'Diet & Nutrition', href: '#booking' },
      { label: 'Exercise Programs', href: '#exercises' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-logo">
              <img src="/flexcare-logo.png" alt="FlexCare logo" className="footer-logo-img" />
              <div>
                <span className="footer-logo-brand">FlexCare</span>
                <span className="footer-logo-sub">ECHS Army Hospital, Perinthalmanna</span>
              </div>
            </a>
            <p className="footer-tagline">
            Compassionate physiotherapy at FlexCare — expert rehabilitation care from Malappuram's trusted Army Hospital clinician.
            </p>
            <div className="footer-social-bar">
              <a href="https://wa.me/12345678900" target="_blank" rel="noopener noreferrer" className="footer-social-btn whatsapp" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              <a href="mailto:contact@flexcare.in" className="footer-social-btn email" aria-label="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(links).map(([heading, items]) => (
            <div className="footer-links-col" key={heading}>
              <h4 className="footer-col-heading">{heading}</h4>
              <ul className="footer-link-list">
                {items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="footer-link">{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} FlexCare. Made with <Heart size={13} fill="#ef4444" color="#ef4444" /> for better recovery.
          </p>
          <button className="back-to-top-btn" onClick={scrollTop} aria-label="Back to top">
            <ArrowUp size={16} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
