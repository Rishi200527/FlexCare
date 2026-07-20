import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasNotif, setHasNotif] = useState(true);

  const whatsappNumber = "12345678900";
  const whatsappMessage = encodeURIComponent(
    "Hello Dr. Aiswarya! 👋 I found FlexCare and I'm interested in booking a physiotherapy consultation. Could you tell me about your availability?"
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  useEffect(() => {
    // Show button after scrolling 300px
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // Show tooltip after 3 seconds
    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true);
      // Auto-hide after 5 more seconds
      setTimeout(() => setShowTooltip(false), 5000);
    }, 3000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const handleClick = () => {
    setHasNotif(false);
    setShowTooltip(false);
  };

  const dismissTooltip = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowTooltip(false);
  };

  return (
    <div className={`whatsapp-float-wrapper ${isVisible ? 'visible' : ''}`}>
      {/* Tooltip Bubble */}
      {showTooltip && (
        <div className="whatsapp-tooltip glass-panel">
          <button className="tooltip-close-btn" onClick={dismissTooltip} aria-label="Dismiss">
            <X size={12} />
          </button>
          <p className="tooltip-title">💬 Chat with Dr. Aiswarya</p>
          <p className="tooltip-body">Typically replies in under 30 minutes. Ask about availability or your condition!</p>
        </div>
      )}

      {/* Main Button */}
      <a
        id="whatsapp-float-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-btn"
        aria-label="Chat on WhatsApp"
        onClick={handleClick}
      >
        {hasNotif && <span className="notif-dot" aria-hidden="true" />}
        <span className="pulse-ring" aria-hidden="true" />
        <MessageCircle size={28} fill="white" color="white" />
      </a>
    </div>
  );
}
