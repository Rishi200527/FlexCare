import React from 'react';
import { useScrollReveal } from './hooks/useScrollReveal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ExerciseLibrary from './components/ExerciseLibrary';
import Testimonials from './components/Testimonials';
import BookingFlow from './components/BookingFlow';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import './App.css';

function App() {
  const pageRef = useScrollReveal();

  return (
    <div ref={pageRef} id="app-root">
      {/* Navigation */}
      <Navbar />

      {/* Hero — full-screen video banner */}
      <Hero />

      {/* About the Therapist */}
      <About />

      {/* Exercise Library */}
      <ExerciseLibrary />

      {/* Patient Testimonials */}
      <Testimonials />

      {/* Booking Wizard */}
      <BookingFlow />

      {/* Inquiry / Contact Form */}
      <InquiryForm />

      {/* Site Footer */}
      <Footer />

      {/* Floating WhatsApp CTA */}
      <WhatsAppButton />
    </div>
  );
}

export default App;
