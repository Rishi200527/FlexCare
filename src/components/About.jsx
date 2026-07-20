import React from 'react';
import { Award, ShieldCheck, GraduationCap, Clock } from 'lucide-react';
import doctorPhoto from '../assets/doctor-aiswarya-pb.png';
import './About.css';

export default function About() {
  const stats = [
    { value: "2+", label: "Years Experience" },
    { value: "850+", label: "Patients Treated" },
    { value: "98%", label: "Patient Satisfaction" },
    { value: "100%", label: "Personalized Care" }
  ];

  const credentials = [
    {
      icon: <GraduationCap size={24} />,
      title: "Bachelor of Physiotherapy (BPT)",
      source: "ECHS Army Hospital Perinthalmanna"
    },
    {
      icon: <Award size={24} />,
      title: "Army Hospital Rehabilitation Clinician",
      source: "ECHS, Malappuram"
    },
    {
      icon: <Clock size={24} />,
      title: "2 Years Clinical Practice",
      source: "Evidence-based orthopedic care"
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Patient-centered Recovery Plans",
      source: "Personalized sessions for every injury"
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        {/* Top Header */}
        <div className="section-header reveal-on-scroll reveal-slide-up">
          <span className="section-tagline">Meet Your Therapist</span>
          <h2 className="section-title">Professional Care Grounded in Science</h2>
          <div className="title-divider"></div>
        </div>

        {/* Bio Grid */}
        <div className="about-grid">
          
          {/* Left Column: Image with Experience Badge */}
          <div className="about-image-wrapper reveal-on-scroll reveal-slide-right">
            <div className="image-border-decor"></div>
            <img 
              src={doctorPhoto}
              alt="Dr. Aiswarya PB, physiotherapist at ECHS Army Hospital Perinthalmanna" 
              className="therapist-photo"
            />
            <div className="experience-badge glass-panel">
              <span className="badge-number">2</span>
              <span className="badge-text">Years of Clinical Care</span>
            </div>
          </div>

          {/* Right Column: Bio & Credentials */}
          <div className="about-details reveal-on-scroll reveal-slide-left">
            <h3 className="therapist-name">Dr. Aiswarya PB, BPT</h3>
            <p className="therapist-role">Physiotherapist, ECHS Army Hospital Perinthalmanna</p>
            
            <p className="therapist-bio">
              "At 25 years old with 2 years of clinical experience, I help people recover from injury, relieve pain, and regain strength using personalized rehabilitation plans. As a practicing physiotherapist at ECHS Army Hospital in Malappuram, I blend compassionate care with evidence-backed treatments tailored for every patient."
            </p>

            <h4 className="credentials-heading">Credentials & Certifications</h4>
            
            <div className="credentials-list">
              {credentials.map((cred, idx) => (
                <div className="credential-item" key={idx}>
                  <div className="credential-icon">{cred.icon}</div>
                  <div className="credential-info">
                    <span className="credential-title">{cred.title}</span>
                    <span className="credential-source">{cred.source}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Counters */}
        <div className="stats-row reveal-on-scroll reveal-slide-up">
          {stats.map((stat, idx) => (
            <div className="stat-card glass-panel hover-lift" key={idx}>
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
