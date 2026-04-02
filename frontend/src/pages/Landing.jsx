import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  Users, Lightbulb, TrendingUp, Heart, ArrowRight, CheckCircle, BookOpen, Handshake, Zap, MessageCircle, Globe, Award, Mail, Phone, Linkedin, Instagram, Twitter
} from 'lucide-react';
import {
  heroData, aboutData, impactData, founderData, accreditationsData, ctaSectionData, ecosystemPreviewData, successStoriesData, statsData
} from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Icon mapping
const iconMap = {
  Users, Lightbulb, TrendingUp, Heart, CheckCircle, BookOpen, Handshake, Zap, MessageCircle, Globe, Award
};

const Landing = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const Icon = ({ name, ...props }) => {
    const IconComponent = iconMap[name];
    return IconComponent ? <IconComponent {...props} /> : null;
  };

  return (
    <>
      <Header />
      <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-headline">{heroData.headline}</h1>
          <p className="hero-subtext">{heroData.subtext}</p>
          <div className="hero-cta">
            <Button className="cta-primary" size="lg">
              {heroData.ctaPrimary}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="cta-secondary" size="lg">
              {heroData.ctaSecondary}
            </Button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <Icon name="Lightbulb" className="h-8 w-8" />
            <span>Innovation</span>
          </div>
          <div className="floating-card card-2">
            <Icon name="Users" className="h-8 w-8" />
            <span>Community</span>
          </div>
          <div className="floating-card card-3">
            <Icon name="TrendingUp" className="h-8 w-8" />
            <span>Growth</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="section-about" className={`about-section ${isVisible['section-about'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{aboutData.title}</h2>
          <p className="about-description">{aboutData.description}</p>
          <div className="about-highlights">
            {aboutData.highlights.map((highlight, index) => (
              <div key={index} className="highlight-item">
                <Icon name="CheckCircle" className="h-5 w-5 highlight-icon" />
                <span>{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="section-impact" className={`impact-section ${isVisible['section-impact'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{impactData.title}</h2>
          <p className="section-subtitle">{impactData.subtitle}</p>
          <div className="impact-grid">
            {impactData.areas.map((area) => (
              <Card key={area.id} className="impact-card">
                <CardHeader>
                  <div className="impact-icon">
                    <Icon name={area.icon} className="h-8 w-8" />
                  </div>
                  <CardTitle>{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{area.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ecosystem Preview Section */}
      <section id="section-ecosystem" className={`ecosystem-section ${isVisible['section-ecosystem'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{ecosystemPreviewData.title}</h2>
          <p className="section-subtitle">{ecosystemPreviewData.subtitle}</p>
          <div className="ecosystem-grid">
            {ecosystemPreviewData.sections.map((section) => (
              <Card key={section.id} className="ecosystem-card">
                <CardHeader>
                  <div className="ecosystem-icon">
                    <Icon name={section.icon} className="h-10 w-10" />
                  </div>
                  <CardTitle className="ecosystem-title">{section.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="ecosystem-description">
                    {section.description}
                  </CardDescription>
                  <Link to={section.link} className="ecosystem-cta">
                    {section.cta}
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="section-stats" className={`stats-section ${isVisible['section-stats'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{statsData.title}</h2>
          <p className="section-subtitle">{statsData.subtitle}</p>
          <div className="stats-grid">
            {statsData.stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <Icon name={stat.icon} className="h-12 w-12 stat-icon" />
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section id="section-stories" className={`success-stories-section ${isVisible['section-stories'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{successStoriesData.title}</h2>
          <p className="section-subtitle">{successStoriesData.subtitle}</p>
          <div className="stories-grid">
            {successStoriesData.stories.map((story) => (
              <Card key={story.id} className="story-card">
                <CardContent className="story-content">
                  <div className="story-avatar">
                    <span className="avatar-initials">{story.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <p className="story-quote">"{story.quote}"</p>
                  <div className="story-author">
                    <h4 className="story-name">{story.name}</h4>
                    <p className="story-role">{story.role}</p>
                  </div>
                  <div className="story-achievement">
                    <Icon name="Award" className="h-5 w-5" />
                    <span>{story.achievement}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About the Founder Section */}
      <section id="section-founder" className={`founder-section ${isVisible['section-founder'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{founderData.title}</h2>
          <p className="section-subtitle">{founderData.subtitle}</p>
          <div className="founder-content">
            <div className="founder-image-wrapper">
              <div className="founder-image-placeholder">
                <span className="founder-initials">ASB</span>
              </div>
            </div>
            <div className="founder-details">
              <h3 className="founder-name">{founderData.founder.name}</h3>
              <p className="founder-role">{founderData.founder.role}</p>
              <p className="founder-bio">{founderData.founder.bio}</p>
              <div className="founder-achievements">
                {founderData.founder.achievements.map((achievement, index) => (
                  <div key={index} className="achievement-item">
                    <Icon name="CheckCircle" className="h-5 w-5 achievement-icon" />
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

      {/* Accreditations Section */}
      <section id="section-accreditations" className={`accreditations-section ${isVisible['section-accreditations'] ? 'fade-in' : ''}`}>
        <div className="container">
          <h2 className="section-title">{accreditationsData.title}</h2>
          <p className="section-subtitle">{accreditationsData.subtitle}</p>
          <div className="partners-grid">
            {accreditationsData.partners.map((partner) => (
              <div key={partner.id} className="partner-card">
                <div className="partner-logo-placeholder">
                  <span className="partner-name">{partner.name}</span>
                </div>
                <p className="partner-full-name">{partner.fullName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">{ctaSectionData.title}</h2>
            <p className="cta-subtitle">{ctaSectionData.subtitle}</p>
            <Button className="cta-button" size="lg">
              {ctaSectionData.buttonText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
    </>
  );
};

export default Landing;
