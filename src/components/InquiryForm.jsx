import React, { useState } from 'react';
import { Send, User, Phone, Mail, MessageSquare, CheckCircle, MapPin, Clock, AlertCircle } from 'lucide-react';
import './InquiryForm.css';

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const subjects = [
    'General Inquiry',
    'Online Session Info',
    'Home Visit Availability',
    'Pricing & Insurance',
    'Exercise Program',
    'Post-Surgery Rehab',
  ];

  const contactInfo = [
    {
      icon: <MessageSquare size={20} />,
      label: 'WhatsApp',
      value: '+1 (234) 567-8900',
      sub: 'Typically replies within 30 min',
      href: 'https://wa.me/12345678900',
    },
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'dr.aiswarya@flexcare.in',
      sub: 'For detailed medical inquiries',
      href: 'mailto:dr.aiswarya@flexcare.in',
    },
    {
      icon: <MapPin size={20} />,
      label: 'Clinic Address',
      value: '48 Wellness Drive, Suite 4A',
      sub: 'Boston, MA 02134 — By appointment only',
      href: '#',
    },
    {
      icon: <Clock size={20} />,
      label: 'Consultation Hours',
      value: 'Mon–Fri: 9 AM – 7 PM',
      sub: 'Sat: 10 AM – 3 PM | Sun: Closed',
      href: null,
    },
  ];

  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: null });
  };

  const validate = () => {
    const e = {};
    if (!formData.name.trim()) e.name = 'Your name is required';
    if (!formData.email.trim()) {
      e.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      e.email = 'Please enter a valid email';
    }
    if (!formData.subject) e.subject = 'Please select a subject';
    if (!formData.message.trim()) e.message = 'Please write your message';
    else if (formData.message.trim().length < 15) e.message = 'Message must be at least 15 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1400);
  };

  const reset = () => {
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="inquiry-section">
      <div className="inquiry-container">
        <div className="section-header reveal-on-scroll reveal-slide-up">
          <span className="section-tagline">Get in Touch</span>
          <h2 className="section-title">Ask a Question or Send a Message</h2>
          <div className="title-divider"></div>
        </div>

        <div className="inquiry-grid">
          {/* Contact Info Column */}
          <div className="contact-info-col reveal-on-scroll reveal-slide-right">
            <h3 className="contact-info-heading">How to Reach Us</h3>
            <p className="contact-info-sub">
              Have a quick question? Reach out directly via WhatsApp for the fastest response. For treatment inquiries, fill out the form.
            </p>

            <div className="contact-cards-list">
              {contactInfo.map((item, i) => (
                <div className="contact-info-card glass-panel" key={i}>
                  <div className="contact-info-icon">{item.icon}</div>
                  <div className="contact-info-text">
                    <span className="contact-info-label">{item.label}</span>
                    {item.href && item.href !== '#' ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact-info-value link">
                        {item.value}
                      </a>
                    ) : (
                      <span className="contact-info-value">{item.value}</span>
                    )}
                    <span className="contact-info-sub-text">{item.sub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form Column */}
          <div className="form-col reveal-on-scroll reveal-slide-left">
            {isSubmitted ? (
              <div className="form-success-state glass-panel">
                <CheckCircle size={56} className="form-success-icon" />
                <h3>Message Received!</h3>
                <p>
                  Thank you, <strong>{formData.name}</strong>. We've received your inquiry about{' '}
                  <strong>"{formData.subject}"</strong>. Dr. Aiswarya PB will personally respond to{' '}
                  <strong>{formData.email}</strong> within 24 hours.
                </p>
                <button className="btn btn-primary" onClick={reset}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="inquiry-form glass-panel" onSubmit={handleSubmit} noValidate>
                <h3 className="form-heading">Send Us a Message</h3>

                <div className="form-row">
                  {/* Name */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <User size={16} className="field-label-icon" /> Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      className={`form-input-text ${errors.name ? 'input-error' : ''}`}
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <span className="error-message-text"><AlertCircle size={12}/> {errors.name}</span>}
                  </div>

                  {/* Email */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <Mail size={16} className="field-label-icon" /> Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      className={`form-input-text ${errors.email ? 'input-error' : ''}`}
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <span className="error-message-text"><AlertCircle size={12}/> {errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  {/* Phone (optional) */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <Phone size={16} className="field-label-icon" /> Phone (Optional)
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      className="form-input-text"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                  </div>

                  {/* Subject */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <MessageSquare size={16} className="field-label-icon" /> Subject
                    </label>
                    <select
                      id="inquiry-subject"
                      className={`form-input-text ${errors.subject ? 'input-error' : ''}`}
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    >
                      <option value="">Select a topic...</option>
                      {subjects.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    {errors.subject && <span className="error-message-text"><AlertCircle size={12}/> {errors.subject}</span>}
                  </div>
                </div>

                {/* Message */}
                <div className="form-field-group">
                  <label className="field-label">
                    <MessageSquare size={16} className="field-label-icon" /> Your Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows="5"
                    className={`form-input-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Tell us about your condition, treatment goals, or any questions you have..."
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                  />
                  {errors.message && <span className="error-message-text"><AlertCircle size={12}/> {errors.message}</span>}
                </div>

                <button
                  id="inquiry-submit"
                  type="submit"
                  className={`btn btn-primary inquiry-submit-btn ${isLoading ? 'loading' : ''}`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
