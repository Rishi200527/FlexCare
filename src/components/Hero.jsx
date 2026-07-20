import React from 'react';
import { ArrowRight, MessageSquare } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  const whatsappNumber = "1234567890"; // Placeholder number
  const whatsappMessage = encodeURIComponent("Hello! I'm interested in booking a consultation with you.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="home" className="hero-section">
      {/* Background Video */}
      <div className="hero-video-container">
        <video 
          className="hero-video" 
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1920"
        >
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-physiotherapist-massaging-patient-s-knee-40523-large.mp4" 
            type="video/mp4" 
          />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <div className="hero-badge reveal-fade">
          <span className="badge-dot"></span>
          ECHS Army Hospital • Perinthalmanna, Malappuram
        </div>
        
        <h1 className="hero-title">
          <span className="title-block">FlexCare by Dr. Aiswarya PB, BPT</span>
          <span className="title-block text-highlight">Expert rehabilitation for every body</span>
        </h1>
        
        <p className="hero-subtitle">
          Restore mobility, relieve pain, and build lasting strength with personalized physiotherapy from a trusted Army Hospital clinician in Malappuram.
        </p>

        <div className="hero-ctas">
          <a href="#booking" className="btn btn-primary btn-lg">
            Book a Session
            <ArrowRight size={18} />
          </a>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-secondary btn-lg"
          >
            <MessageSquare size={18} />
            Talk on WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span className="scroll-text">Scroll to explore</span>
      </div>
    </section>
  );
}
