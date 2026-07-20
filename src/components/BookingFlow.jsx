import React, { useCallback, useState } from 'react';
import { Calendar, Clock, User, Phone, AlignLeft, CheckCircle, Globe, MapPin, ChevronRight, ChevronLeft, CreditCard, LogOut } from 'lucide-react';
import GoogleSignIn from './GoogleSignIn';
import { startRazorpayCheckout } from '../lib/razorpay';
import './BookingFlow.css';

export default function BookingFlow() {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    serviceType: '',
    language: 'English',
    address: '',
    date: '',
    timeSlot: '',
    name: '',
    phone: '',
    concern: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [googleUser, setGoogleUser] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('');
  const [isPaying, setIsPaying] = useState(false);

  const services = [
    {
      id: 'general',
      title: 'General Assessment',
      duration: '45 Mins',
      price: '$45',
      description: 'First-time consultation. Postural screening, diagnostic movement testing, and custom recovery roadmap design.'
    },
    {
      id: 'online',
      title: 'Online Therapy Session',
      duration: '50 Mins',
      price: '$60',
      description: 'One-on-one virtual physiotherapy session. Real-time form correction, guided exercises, and progress tracking.'
    },
    {
      id: 'home',
      title: 'Home Visit Therapy',
      duration: '60 Mins',
      price: '$95',
      description: 'In-person rehabilitation sessions delivered in the comfort of your home. Best for acute post-surgical care.'
    },
    {
      id: 'diet',
      title: 'Diet & Nutrition Session',
      duration: '30 Mins',
      price: '$40',
      description: 'Dedicated nutrition coaching to accelerate tissue recovery, muscle building, and reducing systemic inflammation.'
    }
  ];

  const languages = ['English', 'Spanish', 'French', 'Hindi', 'Arabic'];
  const timeSlots = ['09:00 AM', '10:30 AM', '12:00 PM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

  const selectService = (serviceTitle) => {
    setBookingData({ ...bookingData, serviceType: serviceTitle });
    setFormErrors({ ...formErrors, serviceType: null });
    setStep(2);
  };

  const handleInputChange = (field, value) => {
    setBookingData({ ...bookingData, [field]: value });
    if (formErrors[field]) {
      setFormErrors({ ...formErrors, [field]: null });
    }
  };

  const validateStep2 = () => {
    const errors = {};
    if (bookingData.serviceType === 'Home Visit Therapy' && !bookingData.address.trim()) {
      errors.address = 'Home address is required for home visits';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep3 = () => {
    const errors = {};
    if (!bookingData.date) errors.date = 'Appointment date is required';
    if (!bookingData.timeSlot) errors.timeSlot = 'Please select a time slot';
    if (!bookingData.name.trim()) errors.name = 'Patient name is required';
    if (!bookingData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(bookingData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number';
    }
    if (!bookingData.concern.trim()) errors.concern = 'Please briefly describe your symptoms';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep3()) {
      // Mock submit action
      setIsSubmitted(true);
    }
  };

  const handleGoogleSignIn = useCallback((user) => {
    setGoogleUser(user);
    if (!bookingData.name.trim()) {
      setBookingData((current) => ({ ...current, name: user.name }));
    }
  }, [bookingData.name]);

  const handlePayment = async () => {
    if (!validateStep3()) return;
    setPaymentStatus('');
    setIsPaying(true);
    try {
      await startRazorpayCheckout(bookingData, googleUser, () => {
        setPaymentStatus('Payment verified. Your booking request is now ready to submit.');
      });
    } catch (error) {
      setPaymentStatus(error.message || 'Payment could not be started. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  const resetBooking = () => {
    setBookingData({
      serviceType: '',
      language: 'English',
      address: '',
      date: '',
      timeSlot: '',
      name: '',
      phone: '',
      concern: ''
    });
    setFormErrors({});
    setIsSubmitted(false);
    setPaymentStatus('');
    setStep(1);
  };

  if (isSubmitted) {
    return (
      <section id="booking" className="booking-section">
        <div className="booking-container reveal-on-scroll reveal-scale-up revealed">
          <div className="success-card glass-panel">
            <CheckCircle className="success-icon" size={64} />
            <h3 className="success-title">Appointment Requested!</h3>
            <p className="success-msg">
              Thank you, <strong>{bookingData.name}</strong>. Your session request for <strong>{bookingData.serviceType}</strong> on <strong>{bookingData.date}</strong> at <strong>{bookingData.timeSlot}</strong> has been received.
            </p>
            <div className="success-details glass-panel">
              <p><strong>Preferred Language:</strong> {bookingData.language}</p>
              {bookingData.serviceType === 'Home Visit Therapy' && (
                <p><strong>Home Visit Address:</strong> {bookingData.address}</p>
              )}
              <p><strong>Status:</strong> Pending Approval</p>
            </div>
            <p className="success-footer-msg">
              Dr. Aiswarya PB will review your symptoms and send a confirmation text via WhatsApp or SMS to confirm the appointment.
            </p>
            <button className="btn btn-primary" onClick={resetBooking}>
              Book Another Session
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="booking" className="booking-section">
      <div className="booking-container">
        
        {/* Section Header */}
        <div className="section-header reveal-on-scroll reveal-slide-up">
          <span className="section-tagline">Start Recovery</span>
          <h2 className="section-title">Schedule Your Appointment</h2>
          <div className="title-divider"></div>
        </div>

        {/* Wizard Card Wrapper */}
        <div className="booking-card glass-panel reveal-on-scroll reveal-slide-up">
          
          {/* Step indicators */}
          <div className="step-indicator-bar">
            <div className={`step-dot ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
              <span>1</span>
              <label>Service</label>
            </div>
            <div className="step-connector-line">
              <div className="connector-progress" style={{width: step === 2 ? '50%' : step === 3 ? '100%' : '0%'}}></div>
            </div>
            <div className={`step-dot ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
              <span>2</span>
              <label>Preferences</label>
            </div>
            <div className="step-connector-line">
              <div className="connector-progress" style={{width: step === 3 ? '100%' : '0%'}}></div>
            </div>
            <div className={`step-dot ${step >= 3 ? 'active' : ''}`}>
              <span>3</span>
              <label>Schedule & Details</label>
            </div>
          </div>

          <div className="booking-card-content">
            
            {/* STEP 1: SERVICE TYPE */}
            {step === 1 && (
              <div className="step-content-panel">
                <h4 className="step-heading">Select Session Category</h4>
                <p className="step-description">Choose the therapy setting that matches your clinical needs.</p>
                
                <div className="services-grid">
                  {services.map((service) => (
                    <div 
                      key={service.id} 
                      className={`service-card-select hover-lift ${bookingData.serviceType === service.title ? 'selected' : ''}`}
                      onClick={() => selectService(service.title)}
                    >
                      <div className="service-card-head">
                        <span className="service-card-title">{service.title}</span>
                        <div className="service-card-price-tag">
                          <span className="service-price">{service.price}</span>
                          <span className="service-dur">/ {service.duration}</span>
                        </div>
                      </div>
                      <p className="service-card-desc">{service.description}</p>
                      <button className="select-btn-badge">
                        Select Category <ChevronRight size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: SESSION PREFERENCES */}
            {step === 2 && (
              <div className="step-content-panel">
                <h4 className="step-heading">Configure Session Preferences</h4>
                <p className="step-description">Let us tailor the consultation experience to your preferences.</p>

                <div className="form-group-wrap">
                  {/* Language Selection */}
                  <div className="form-field-group">
                    <label className="field-label">
                      <Globe size={18} className="field-label-icon" />
                      Session Language Preference
                    </label>
                    <div className="chips-container">
                      {languages.map((lang) => (
                        <button
                          type="button"
                          key={lang}
                          className={`chip-btn ${bookingData.language === lang ? 'active' : ''}`}
                          onClick={() => handleInputChange('language', lang)}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Address Selection (Dynamic) */}
                  {bookingData.serviceType === 'Home Visit Therapy' ? (
                    <div className="form-field-group reveal-fade">
                      <label className="field-label">
                        <MapPin size={18} className="field-label-icon text-highlight-icon" />
                        Home Visit Location / Address
                      </label>
                      <input
                        type="text"
                        className={`form-input-text ${formErrors.address ? 'input-error' : ''}`}
                        placeholder="Enter full street address and unit number"
                        value={bookingData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                      />
                      {formErrors.address ? (
                        <span className="error-message-text">{formErrors.address}</span>
                      ) : (
                        <span className="helper-message-text">Home visits are available within our 15km service radius.</span>
                      )}
                    </div>
                  ) : (
                    <div className="virtual-session-notice glass-panel">
                      <Globe size={32} className="notice-icon" />
                      <div className="notice-text">
                        <strong>Virtual Consultation Setup</strong>
                        <p>You have selected a virtual consultation. We will conduct the session via a secure, high-definition video conferencing link sent to your phone/email before the session.</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="wizard-navigation-buttons">
                  <button type="button" className="btn btn-secondary" onClick={prevStep}>
                    <ChevronLeft size={16} /> Back
                  </button>
                  <button type="button" className="btn btn-primary" onClick={nextStep}>
                    Continue <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: SCHEDULE & DETAILS */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="step-content-panel">
                <h4 className="step-heading">Appointment Details & Scheduler</h4>
                <p className="step-description">Fill in patient information and choose an available recovery slot.</p>

                <div className="scheduling-grid">
                  {/* Left Column: Date & Time */}
                  <div className="scheduling-col">
                    <div className="form-field-group account-field-group">
                      <label className="field-label">Sign in to save your details</label>
                      {googleUser ? (
                        <div className="signed-in-account">
                          <div>
                            <strong>{googleUser.name}</strong>
                            <span>{googleUser.email}</span>
                          </div>
                          <button type="button" className="account-sign-out" onClick={() => setGoogleUser(null)}>
                            <LogOut size={14} /> Sign out
                          </button>
                        </div>
                      ) : (
                        <>
                          <GoogleSignIn onSignedIn={handleGoogleSignIn} />
                          <span className="helper-message-text">New patients can create their account with Google in one step.</span>
                        </>
                      )}
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">
                        <Calendar size={18} className="field-label-icon" />
                        Select Date
                      </label>
                      <input
                        type="date"
                        className={`form-input-text ${formErrors.date ? 'input-error' : ''}`}
                        min={new Date().toISOString().split('T')[0]}
                        value={bookingData.date}
                        onChange={(e) => handleInputChange('date', e.target.value)}
                      />
                      {formErrors.date && <span className="error-message-text">{formErrors.date}</span>}
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">
                        <Clock size={18} className="field-label-icon" />
                        Select Time Slot
                      </label>
                      <div className="time-slots-container">
                        {timeSlots.map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            className={`time-slot-btn ${bookingData.timeSlot === slot ? 'active' : ''}`}
                            onClick={() => handleInputChange('timeSlot', slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      {formErrors.timeSlot && <span className="error-message-text">{formErrors.timeSlot}</span>}
                    </div>
                  </div>

                  {/* Right Column: Patient Info */}
                  <div className="scheduling-col">
                    <div className="form-field-group">
                      <label className="field-label">
                        <User size={18} className="field-label-icon" />
                        Patient Full Name
                      </label>
                      <input
                        type="text"
                        className={`form-input-text ${formErrors.name ? 'input-error' : ''}`}
                        placeholder="John Doe"
                        value={bookingData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                      />
                      {formErrors.name && <span className="error-message-text">{formErrors.name}</span>}
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">
                        <Phone size={18} className="field-label-icon" />
                        WhatsApp / Phone Number
                      </label>
                      <input
                        type="tel"
                        className={`form-input-text ${formErrors.phone ? 'input-error' : ''}`}
                        placeholder="+1 (555) 019-2834"
                        value={bookingData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                      />
                      {formErrors.phone && <span className="error-message-text">{formErrors.phone}</span>}
                    </div>

                    <div className="form-field-group">
                      <label className="field-label">
                        <AlignLeft size={18} className="field-label-icon" />
                        Describe Symptoms & Main Concern
                      </label>
                      <textarea
                        rows="3"
                        className={`form-input-textarea ${formErrors.concern ? 'input-error' : ''}`}
                        placeholder="E.g., Lower back stiffness when sitting for long hours, radiating ache down the leg..."
                        value={bookingData.concern}
                        onChange={(e) => handleInputChange('concern', e.target.value)}
                      ></textarea>
                      {formErrors.concern && <span className="error-message-text">{formErrors.concern}</span>}
                    </div>
                  </div>
                </div>

                {/* Booking summary box */}
                <div className="booking-summary-preview glass-panel">
                  <h5>Booking Summary</h5>
                  <div className="summary-pills">
                    <span><strong>Service:</strong> {bookingData.serviceType}</span>
                    <span><strong>Language:</strong> {bookingData.language}</span>
                    {bookingData.date && <span><strong>Date:</strong> {bookingData.date}</span>}
                    {bookingData.timeSlot && <span><strong>Time:</strong> {bookingData.timeSlot}</span>}
                  </div>
                </div>

                <div className="wizard-navigation-buttons">
                  <button type="button" className="btn btn-secondary" onClick={prevStep}>
                    <ChevronLeft size={16} /> Back
                  </button>
                  <div className="booking-action-group">
                    <button type="button" className="btn btn-secondary pay-now-btn" onClick={handlePayment} disabled={isPaying}>
                      <CreditCard size={16} /> {isPaying ? 'Opening payment…' : 'Pay securely with Razorpay'}
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Submit Request <CheckCircle size={16} />
                    </button>
                  </div>
                </div>
                {paymentStatus && <p className={`payment-status ${paymentStatus.startsWith('Payment verified') ? 'success' : 'error'}`} role="status">{paymentStatus}</p>}
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
