import React, { useState } from 'react';
import { ArrowUpRight, Mail, Phone, MapPin, Send, CheckCircle, Loader } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './Contact.css';

// 👇 Replace this with your Google Apps Script Web App URL after deploying
const SHEET_URL = 'https://script.google.com/macros/s/AKfycbzISp3TEMngqIHJKRNDzxuGm9ggyMGhDzXlV30MVS3nQtbKZaRAkFWtoWgbYNe7T_oC/exec';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    service: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await fetch(SHEET_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Apps Script
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setSubmitted(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="contact section-padding">
      <div className="container">

        {/* Header */}
        <motion.div
          className="contact-header"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="badge">Let's Talk</span>
          <h2 className="heading-md text-light justify-center">
            Start Your Project With Us
          </h2>
          <p className="contact-subheading">
            Tell us about your project and we'll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="contact-grid">

          {/* Left — Info Panel */}
          <motion.div
            className="contact-info glass-card"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="info-title">Get in Touch</h3>
            <p className="info-desc">
              We're a team of passionate designers and developers ready to bring your vision to life. Drop us a message and let's create something remarkable together.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="detail-icon-wrapper">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="detail-label">Email</span>
                  <a href="mailto:struct.agency1@gmail.com" className="detail-value">
                    struct.agency1@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="detail-icon-wrapper">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="detail-label">Phone</span>
                  <a href="tel:+918555890435" className="detail-value">+91 85558 90435</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="detail-icon-wrapper">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="detail-label">Location</span>
                  <span className="detail-value">Vijayawada, India</span>
                </div>
              </div>
            </div>

            <div className="availability-badge">
              <span className="availability-dot"></span>
              Available for new projects
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className="contact-form-wrapper glass-card"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  className="success-state"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 100 }}
                >
                  <div className="success-icon">
                    <CheckCircle size={48} />
                  </div>
                  <h3>Enquiry Sent!</h3>
                  <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn-primary" onClick={() => setSubmitted(false)}>
                    Send Another <ArrowUpRight size={18} />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        type="email"
                        name="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="company">Company / Brand</label>
                      <input
                        id="company"
                        type="text"
                        name="company"
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget">Budget Range</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="" disabled>Select budget</option>
                        <option value="<5k">Under ₹5,000</option>
                        <option value="5k-25k">₹5,000 – ₹25,000</option>
                        <option value="25k-100k">₹25,000 – ₹1,00,000</option>
                        <option value="100k+">₹1,00,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="service">Service Needed *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>What can we help you with?</option>
                      <option value="web">Web Development</option>
                      <option value="app">App Development</option>
                      <option value="design">UI/UX Design</option>
                      <option value="branding">Branding & Identity</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Tell us about your project, goals, and timeline..."
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {error && <p className="form-error">{error}</p>}
                  <button type="submit" className="btn-primary submit-btn" disabled={loading}>
                    {loading ? (
                      <><Loader size={18} className="spin" /> Sending...</>
                    ) : (
                      <>Send Enquiry <Send size={18} /></>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
