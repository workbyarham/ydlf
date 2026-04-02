import React from 'react';
import { Card } from '../components/ui/card';
import { aboutUsData, founderData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle } from 'lucide-react';
import { Mail, Phone, Linkedin, Instagram, Twitter } from 'lucide-react';

const AboutUs = () => {
  return (
    <>
      <Header />
      <div className="page-content">
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <h1 className="page-title">{aboutUsData.title}</h1>
            <p className="page-subtitle">Learn more about our journey, mission, and values</p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mission-vision-section">
          <div className="container">
            <div className="mission-vision-grid">
              <Card className="mission-card">
                <div className="mv-content">
                  <h3 className="mv-title">{aboutUsData.mission.title}</h3>
                  <p className="mv-description">{aboutUsData.mission.description}</p>
                </div>
              </Card>
              <Card className="vision-card">
                <div className="mv-content">
                  <h3 className="mv-title">{aboutUsData.vision.title}</h3>
                  <p className="mv-description">{aboutUsData.vision.description}</p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="story-section">
          <div className="container">
            <h2 className="section-title">{aboutUsData.story.title}</h2>
            <p className="story-text">{aboutUsData.story.description}</p>
          </div>
        </section>

        {/* Founder Section */}
        <section className="founder-detail-section">
          <div className="container">
            <h2 className="section-title">Meet Our Founder</h2>
            <div className="founder-detail-content">
              <div className="founder-image-large">
                <div className="founder-image-placeholder-large">
                  <span className="founder-initials-large">ASB</span>
                </div>
              </div>
              <div className="founder-info">
                <h3 className="founder-name-large">{founderData.founder.name}</h3>
                <p className="founder-role-large">{founderData.founder.role}</p>
                <p className="founder-bio-large">{founderData.founder.bio}</p>
                <div className="founder-achievements-large">
                  {founderData.founder.achievements.map((achievement, index) => (
                    <div key={index} className="achievement-item-large">
                      <CheckCircle className="h-5 w-5 achievement-icon-large" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
                
                {/* Get in Touch Section */}
                <div className="founder-contact-section">
                  <h4 className="contact-title">Get in Touch with Founder</h4>
                  <div className="contact-links">
                    <a href={`mailto:${founderData.founder.contact.email}`} className="contact-link" target="_blank" rel="noopener noreferrer">
                      <Mail className="h-5 w-5" />
                      <span>Email</span>
                    </a>
                    <a href={`tel:${founderData.founder.contact.phone}`} className="contact-link">
                      <Phone className="h-5 w-5" />
                      <span>Phone</span>
                    </a>
                    <a href={founderData.founder.contact.linkedin} className="contact-link" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-5 w-5" />
                      <span>LinkedIn</span>
                    </a>
                    <a href={founderData.founder.contact.instagram} className="contact-link" target="_blank" rel="noopener noreferrer">
                      <Instagram className="h-5 w-5" />
                      <span>Instagram</span>
                    </a>
                    <a href={founderData.founder.contact.twitter} className="contact-link" target="_blank" rel="noopener noreferrer">
                      <Twitter className="h-5 w-5" />
                      <span>Twitter</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <div className="container">
            <h2 className="section-title">Our Core Values</h2>
            <div className="values-grid">
              {aboutUsData.values.map((value) => (
                <Card key={value.id} className="value-card">
                  <div className="value-content">
                    <h3 className="value-title">{value.title}</h3>
                    <p className="value-description">{value.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default AboutUs;
