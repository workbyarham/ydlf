import React, { useState } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { contactData, footerData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Twitter, Link as LinkIcon } from 'lucide-react';

const iconMap = {
  Instagram, Linkedin, Twitter, Link: LinkIcon
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission will be handled later with backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const Icon = ({ name, ...props }) => {
    const IconComponent = iconMap[name];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <>
      <Header />
      <div className="page-content">
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <h1 className="page-title">{contactData.title}</h1>
            <p className="page-subtitle">{contactData.subtitle}</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">
          <div className="container">
            <div className="contact-grid">
              {/* Contact Form */}
              <Card className="contact-form-card">
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      {contactData.formFields.name}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      {contactData.formFields.email}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="Enter your email"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">
                      {contactData.formFields.subject}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="form-input"
                      placeholder="What is this about?"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      {contactData.formFields.message}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="form-textarea"
                      placeholder="Your message..."
                    />
                  </div>

                  <Button type="submit" className="submit-button">
                    <Send className="h-5 w-5 mr-2" />
                    {contactData.formFields.submitButton}
                  </Button>
                </form>
              </Card>

              {/* Contact Info */}
              <div className="contact-info-wrapper">
                <Card className="contact-info-card">
                  <h3 className="contact-info-title">Contact Information</h3>
                  
                  <div className="contact-info-item">
                    <Mail className="h-6 w-6 contact-icon" />
                    <div>
                      <p className="contact-info-label">Email</p>
                      <a href={`mailto:${contactData.contactInfo.email}`} className="contact-info-value">
                        {contactData.contactInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <Phone className="h-6 w-6 contact-icon" />
                    <div>
                      <p className="contact-info-label">Phone</p>
                      <a href={`tel:${contactData.contactInfo.phone}`} className="contact-info-value">
                        {contactData.contactInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="contact-info-item">
                    <MapPin className="h-6 w-6 contact-icon" />
                    <div>
                      <p className="contact-info-label">Location</p>
                      <p className="contact-info-value">{contactData.contactInfo.address}</p>
                    </div>
                  </div>
                </Card>

                <Card className="social-card">
                  <h3 className="social-title">{contactData.socialPrompt}</h3>
                  <div className="social-links-contact">
                    {footerData.social.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className="social-link-contact"
                        aria-label={social.platform}
                      >
                        <Icon name={social.icon} className="h-6 w-6" />
                        <span>{social.platform}</span>
                      </a>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
