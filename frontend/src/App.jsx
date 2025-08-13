import React, { useState, useEffect } from 'react';
import { Camera, Heart, Mountain, Search, MapPin, Phone, Mail, Menu, X, Check, Send, Calendar, Users } from 'lucide-react';
import './App.css';

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    eventDate: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Portfolio images data
  const portfolioImages = [
    { id: 1, category: 'wedding', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600', title: 'Beautiful Wedding Ceremony' },
    { id: 2, category: 'outdoor', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', title: 'Mountain Adventure Session' },
    { id: 3, category: 'engagement', url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600', title: 'Romantic Engagement' },
    { id: 4, category: 'wedding', url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=600', title: 'Wedding Reception' },
    { id: 5, category: 'outdoor', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600', title: 'Forest Adventure' },
    { id: 6, category: 'engagement', url: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600', title: 'Sunset Engagement' }
  ];

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Filter portfolio
  const filteredImages = activeFilter === 'all' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === activeFilter);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    return newErrors;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        service: '',
        eventDate: '',
        message: ''
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 2000);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-content">
            <div className="nav-brand">
              <Camera className="nav-brand-icon" />
              Eternal Moments
            </div>
            
            {/* Desktop Menu */}
            <div className="nav-links desktop-menu">
              {['home', 'services', 'portfolio', 'about', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="nav-link"
                >
                  {item}
                </button>
              ))}
            </div>
            
            {/* Mobile Menu Button */}
            <div className="mobile-menu-button">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="mobile-toggle"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="mobile-menu">
              <div className="mobile-menu-content">
                {['home', 'services', 'portfolio', 'about', 'contact'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="mobile-menu-item"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div 
          className="hero-background"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519741497674-611481863552?w=1920')`
          }}
        />
        <div className="hero-content">
          <h1 className="hero-title">
            Capturing Forever
          </h1>
          <p className="hero-subtitle">
            Professional Wedding & Outdoor Photography that tells your unique love story
          </p>
          <div className="hero-buttons">
            <button
              onClick={() => scrollToSection('contact')}
              className="btn btn-primary btn-hero"
            >
              Book Consultation
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="btn btn-secondary btn-hero"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              We specialize in capturing life's most precious moments with artistry and emotion
            </p>
          </div>
          
          <div className="services-grid">
            {/* Wedding Photography */}
            <div className="service-card wedding-card">
              <div className="service-icon wedding-icon">
                <Heart size={43} />
              </div>
              <h3 className="service-title">Wedding Photography</h3>
              <p className="service-description">Complete wedding day coverage from preparation to reception. Capturing every precious moment of your special day.</p>
              <ul className="service-features">
                <li className="service-feature"><Check className="feature-check wedding-check" size={16} />Pre-wedding consultation</li>
                <li className="service-feature"><Check className="feature-check wedding-check" size={16} />Full day coverage</li>
                <li className="service-feature"><Check className="feature-check wedding-check" size={16} />Edited high-res gallery</li>
                <li className="service-feature"><Check className="feature-check wedding-check" size={16} />Online gallery sharing</li>
              </ul>
              <div className="service-price wedding-price">Starting at</div>
            </div>

            {/* Outdoor Photography */}
            <div className="service-card outdoor-card">
              <div className="service-icon outdoor-icon">
                <Mountain size={48} />
              </div>
              <h3 className="service-title">Outdoor Sessions</h3>
              <p className="service-description">Adventure and nature photography sessions in stunning outdoor locations for couples and families.</p>
              <ul className="service-features">
                <li className="service-feature"><Check className="feature-check outdoor-check" size={16} />Location scouting</li>
                <li className="service-feature"><Check className="feature-check outdoor-check" size={16} />2-3 hour sessions</li>
                <li className="service-feature"><Check className="feature-check outdoor-check" size={16} />50+ edited images</li>
                <li className="service-feature"><Check className="feature-check outdoor-check" size={16} />Print release included</li>
              </ul>
              <div className="service-price outdoor-price">Starting at </div>
            </div>

            {/* Engagement Photography */}
            <div className="service-card engagement-card">
              <div className="service-icon engagement-icon">
                <Heart size={48} />
              </div>
              <h3 className="service-title">Engagement Sessions</h3>
              <p className="service-description">Romantic engagement photography sessions to celebrate your love and create beautiful save-the-date images.</p>
              <ul className="service-features">
                <li className="service-feature"><Check className="feature-check engagement-check" size={16} />1-2 hour session</li>
                <li className="service-feature"><Check className="feature-check engagement-check" size={16} />Outfit changes welcome</li>
                <li className="service-feature"><Check className="feature-check engagement-check" size={16} />30+ edited images</li>
                <li className="service-feature"><Check className="feature-check engagement-check" size={16} />Perfect for save-the-dates</li>
              </ul>
              <div className="service-price engagement-price">Starting at </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Portfolio</h2>
            <p className="section-subtitle">Recent work showcasing our passion for photography</p>
          </div>

          {/* Portfolio Filter */}
          <div className="portfolio-filter">
            <div className="filter-buttons">
              {[
                { key: 'all', label: 'All' },
                { key: 'wedding', label: 'Weddings' },
                { key: 'outdoor', label: 'Outdoor' },
                { key: 'engagement', label: 'Engagement' }
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`filter-btn ${activeFilter === filter.key ? 'filter-btn-active' : ''}`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Grid */}
          <div className="portfolio-grid">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="portfolio-item"
                onClick={() => setLightboxImage(image.url)}
              >
                <img
                  src={image.url}
                  alt={image.title}
                  className="portfolio-image"
                />
                <div className="portfolio-overlay">
                  <Search className="portfolio-search-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About Me</h2>
              <p className="about-paragraph">
                Hi, I'm Sarah, a passionate wedding and outdoor photographer with over 8 years of experience 
                capturing life's most beautiful moments. I believe every couple has a unique story to tell, 
                and I'm here to help you tell yours through stunning imagery.
              </p>
              <p className="about-paragraph">
                My approach combines photojournalistic storytelling with artistic creativity, ensuring 
                your photos are both authentic and breathtaking. When I'm not behind the camera, 
                you'll find me exploring new outdoor locations or planning my next adventure.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <div className="stat-number">100+</div>
                  <div className="stat-label">Weddings</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10</div>
                  <div className="stat-label">Years Experience</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">5⭐</div>
                  <div className="stat-label">Average Rating</div>
                </div>
              </div>
            </div>
            <div className="about-image-container">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616c727e7d1?w=600"
                alt="Photographer"
                className="about-image"
              />
              <div className="about-badge">
                <Camera size={23} className="about-badge-icon" />
                <div className="about-badge-text">Professional Photographer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Ready to capture your special moments? Let's chat!</p>
          </div>

          <div className="contact-content">
            {/* Contact Form */}
            <div className="contact-form-container">
              <div className="form-header">
                <div className="form-icon-wrapper">
                  <Send className="form-icon" size={24} />
                </div>
                <div>
                  <h3 className="form-title">Send us a message</h3>
                  <p className="form-subtitle">Fill out the details below and we'll get back to you soon</p>
                </div>
              </div>

              {isSubmitted && (
                <div className="success-message">
                  <Check className="success-icon" size={24} />
                  <div>
                    <p className="success-title">Message sent successfully!</p>
                    <p className="success-subtitle">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className={`form-input ${errors.firstName ? 'form-input-error' : ''}`}
                      placeholder="Enter your first name"
                    />
                    {errors.firstName && (
                      <p className="error-message">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className={`form-input ${errors.lastName ? 'form-input-error' : ''}`}
                      placeholder="Enter your last name"
                    />
                    {errors.lastName && (
                      <p className="error-message">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="error-message">{errors.email}</p>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`form-input ${errors.phone ? 'form-input-error' : ''}`}
                      placeholder="+91 XXXXX XXXXX"
                    />
                    {errors.phone && (
                      <p className="error-message">{errors.phone}</p>
                    )}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Service Type *</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className={`form-select ${errors.service ? 'form-input-error' : ''}`}
                    >
                      <option value="">Select a service</option>
                      <option value="wedding">Wedding Photography</option>
                      <option value="outdoor">Outdoor Session</option>
                      <option value="engagement">Engagement Session</option>
                      <option value="other">Other Services</option>
                    </select>
                    {errors.service && (
                      <p className="error-message">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <Calendar className="inline-icon" size={16} />
                    Event Date (Optional)
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Tell us about your vision *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`form-textarea ${errors.message ? 'form-input-error' : ''}`}
                    placeholder="Describe your event, preferred style, special requirements, or any questions you have..."
                  />
                  {errors.message && (
                    <p className="error-message">{errors.message}</p>
                  )}
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn btn-primary btn-full-width"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="contact-info">
              <div className="contact-info-header">
                <h3 className="contact-info-title">Contact Information</h3>
                <p className="contact-info-subtitle">Get in touch with us through any of these channels</p>
              </div>

              <div className="contact-info-items">
                <div className="contact-info-item">
                  <div className="contact-icon-wrapper location-icon">
                    <MapPin className="contact-icon" size={24} />
                  </div>
                  <div className="contact-details">
                    <h4 className="contact-label">Studio Location</h4>
                    <p className="contact-value">Salur, Andhra Pradesh, India</p>
                    <p className="contact-subtext">Available for destination shoots</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon-wrapper phone-icon">
                    <Phone className="contact-icon" size={24} />
                  </div>
                  <div className="contact-details">
                    <h4 className="contact-label">Phone & WhatsApp</h4>
                    <p className="contact-value">+91 8555064393</p>
                    <p className="contact-subtext">Available 9 AM - 8 PM</p>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-icon-wrapper email-icon">
                    <Mail className="contact-icon" size={24} />
                  </div>
                  <div className="contact-details">
                    <h4 className="contact-label">Email Address</h4>
                    <p className="contact-value">maadigital@gmail.com</p>
                    <p className="contact-subtext">We reply within 24 hours</p>
                  </div>
                </div>
              </div>

              <div className="contact-cta">
                <h4 className="cta-title">Ready to get started?</h4>
                <p className="cta-subtitle">Book your consultation today and let's create something beautiful together.</p>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="btn btn-secondary"
                >
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div className="footer-brand">
                <Camera className="footer-brand-icon" />
                Eternal Moments
              </div>
              <p className="footer-description">Capturing your most precious memories with artistry and emotion.</p>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Services</h4>
              <ul className="footer-list">
                <li>Wedding Photography</li>
                <li>Outdoor Sessions</li>
                <li>Engagement Photos</li>
                <li>Event Photography</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Quick Links</h4>
              <ul className="footer-list">
                {['home', 'portfolio', 'about', 'contact'].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item)}
                      className="footer-link"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="footer-title">Contact Info</h4>
              <div className="footer-contact">
                <p className="footer-contact-item"><MapPin className="footer-contact-icon" size={16} />Salur, AP, India</p>
                <p className="footer-contact-item"><Phone className="footer-contact-icon" size={16} />+91 8555064393</p>
                <p className="footer-contact-item"><Mail className="footer-contact-icon" size={16} />maadigital@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Eternal Moments. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="lightbox">
          <div className="lightbox-content">
            <img
              src={lightboxImage}
              alt="Portfolio Image"
              className="lightbox-image"
            />
            <button
              onClick={() => setLightboxImage(null)}
              className="lightbox-close"
            >
              <X size={32} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;