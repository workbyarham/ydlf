import React from 'react';
import { Card } from '../components/ui/card';
import { socialImpactWingData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart, Users, GraduationCap, Handshake, CheckCircle, Clock, UserCheck } from 'lucide-react';

const SocialImpactWing = () => {
  const { title, subtitle, heroDescription, sections } = socialImpactWingData;

  return (
    <>
      <Header />
      <div className="page-content">
        {/* Page Hero */}
        <section className="page-hero wing-hero-social">
          <div className="container">
            <h1 className="page-title">{title}</h1>
            <p className="page-subtitle">{subtitle}</p>
            <p className="wing-hero-description">{heroDescription}</p>
          </div>
        </section>

        {/* Impact Stats */}
        <section className="impact-stats-section">
          <div className="container">
            <div className="stats-grid">
              {sections.impact.stats.map((stat, index) => (
                <div key={index} className="stat-card">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Types Section */}
        <section className="wing-section">
          <div className="container">
            <div className="wing-section-header">
              <Users className="h-10 w-10 section-icon" />
              <h2 className="section-title">{sections.membershipTypes.title}</h2>
              <p className="section-subtitle">{sections.membershipTypes.description}</p>
            </div>
            
            <div className="membership-grid">
              {sections.membershipTypes.types.map((membership) => (
                <Card key={membership.id} className="membership-card">
                  <div className="membership-header">
                    <Heart className="h-10 w-10 membership-icon" />
                    <h3 className="membership-type">{membership.type}</h3>
                  </div>
                  <p className="membership-description">{membership.description}</p>
                  
                  <div className="membership-benefits">
                    <h4 className="benefits-title">Benefits:</h4>
                    {membership.benefits.map((benefit, index) => (
                      <div key={index} className="benefit-item">
                        <CheckCircle className="h-4 w-4 benefit-check" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="membership-cta-btn">{membership.cta}</button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Free Programs Section */}
        <section className="wing-section free-programs-section">
          <div className="container">
            <div className="wing-section-header">
              <GraduationCap className="h-10 w-10 section-icon" />
              <h2 className="section-title">{sections.freePrograms.title}</h2>
              <p className="section-subtitle">{sections.freePrograms.description}</p>
            </div>
            
            <div className="free-programs-grid">
              {sections.freePrograms.programs.map((program) => (
                <Card key={program.id} className="free-program-card">
                  <div className="free-program-badge">FREE</div>
                  <h3 className="free-program-title">{program.title}</h3>
                  <div className="free-program-details">
                    <div className="program-detail">
                      <Clock className="h-4 w-4" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="program-detail">
                      <UserCheck className="h-4 w-4" />
                      <span>{program.frequency}</span>
                    </div>
                  </div>
                  <div className="program-audience">
                    For: {program.audience}
                  </div>
                  <button className="program-register-btn">Register Free</button>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Volunteer CTA Section */}
        <section className="volunteer-cta-section">
          <div className="container">
            <Card className="volunteer-cta-card">
              <div className="volunteer-cta-content">
                <Handshake className="h-16 w-16 volunteer-icon" />
                <h2 className="volunteer-cta-title">Make a Difference Today</h2>
                <p className="volunteer-cta-text">
                  Join our community of volunteers and help empower underprivileged youth through education and mentorship
                </p>
                <div className="volunteer-cta-buttons">
                  <button className="volunteer-btn-primary">Become a Volunteer</button>
                  <button className="volunteer-btn-secondary">Donate Resources</button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Final CTA */}
        <section className="wing-cta-section">
          <div className="container">
            <div className="cta-box">
              <h2 className="cta-box-title">Join Our Community</h2>
              <p className="cta-box-text">
                Be part of a movement that's creating real social impact through digital literacy
              </p>
              <a href="/contact" className="cta-box-button">
                Get Involved
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default SocialImpactWing;
