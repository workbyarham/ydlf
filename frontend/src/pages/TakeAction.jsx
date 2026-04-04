import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { administrativeWingData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Heart, CheckCircle, Download, Award } from 'lucide-react';

const TakeAction = () => {
  const { sections } = administrativeWingData;

  const getColorClass = (color) => {
    const colors = {
      green: 'package-green',
      blue: 'package-blue',
      purple: 'package-purple',
      orange: 'package-orange',
      red: 'package-red',
      yellow: 'package-yellow',
      brown: 'package-brown',
      black: 'package-black',
      platinum: 'package-platinum'
    };
    return colors[color] || 'package-default';
  };

  return (
    <>
      <Header />
      <div className="page-content">
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <h1 className="page-title">Take Action - Partner With Us</h1>
            <p className="page-subtitle">
              Support digital literacy and youth empowerment through strategic partnerships and sponsorships
            </p>
          </div>
        </section>

        {/* Sponsorship Section */}
        <section className="wing-section sponsorship-section">
          <div className="container">
            <div className="wing-section-header">
              <Award className="h-12 w-12 section-icon" />
              <h2 className="section-title">{sections.sponsorship.title}</h2>
              <p className="section-subtitle">{sections.sponsorship.subtitle}</p>
            </div>
            
            <div className="sponsorship-packages-grid">
              {sections.sponsorship.packages.filter(pkg => pkg.id !== 7).map((pkg) => (
                <Card key={pkg.id} className={`sponsorship-package-card ${getColorClass(pkg.color)}`}>
                  <h3 className="sponsorship-package-name">{pkg.name}</h3>
                  <div className="sponsorship-price">
                    {pkg.priceRange || `₹${pkg.price.toLocaleString()}`}
                  </div>
                  
                  <div className="sponsorship-benefits">
                    {pkg.benefits.map((benefit, index) => (
                      <div key={index} className="benefit-item">
                        <CheckCircle className="h-4 w-4 benefit-check" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link to="/contact" className="sponsorship-btn">
                    Become a Partner
                  </Link>
                </Card>
              ))}
            </div>

            {/* Premium Platinum Partner - New Design */}
            {sections.sponsorship.packages.find(pkg => pkg.id === 7) && (
              <div className="platinum-partnership-redesign">
                <Card className="platinum-card-new">
                  <div className="platinum-header-new">
                    <div className="platinum-badge-new">
                      <Award className="h-10 w-10" />
                      <span>FLAGSHIP PARTNERSHIP</span>
                    </div>
                    <h3 className="platinum-title-new">
                      {sections.sponsorship.packages.find(pkg => pkg.id === 7).name}
                    </h3>
                    <div className="platinum-price-new">
                      ₹{sections.sponsorship.packages.find(pkg => pkg.id === 7).price.toLocaleString()}
                    </div>
                    <p className="platinum-subtitle-new">Transform Communities, Build Legacy, Drive Maximum Impact</p>
                  </div>
                  
                  <div className="platinum-content-new">
                    <div className="platinum-description-box">
                      <h4>The Pinnacle of Partnership</h4>
                      <p>
                        As a Platinum Partner, your organization becomes the cornerstone of our mission to empower youth through digital literacy. 
                        This is the highest tier of partnership, offering unparalleled visibility, strategic involvement, and the opportunity to 
                        shape the future of digital education in India.
                      </p>
                    </div>
                    
                    <div className="platinum-benefits-grid">
                      {sections.sponsorship.packages.find(pkg => pkg.id === 7).benefits.map((benefit, index) => (
                        <div key={index} className="platinum-benefit-card">
                          <CheckCircle className="h-6 w-6 platinum-check" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="platinum-impact-stats">
                      <div className="impact-stat-item">
                        <div className="stat-number">5L+</div>
                        <div className="stat-label">Youth Reached Annually</div>
                      </div>
                      <div className="impact-stat-item">
                        <div className="stat-number">100+</div>
                        <div className="stat-label">Programs & Workshops</div>
                      </div>
                      <div className="impact-stat-item">
                        <div className="stat-number">50+</div>
                        <div className="stat-label">Partner Organizations</div>
                      </div>
                    </div>
                    
                    <div className="platinum-cta-section">
                      <Link to="/contact" className="platinum-cta-primary-new">
                        <Award className="h-5 w-5" />
                        Schedule Partnership Discussion
                      </Link>
                      <a href="https://drive.google.com/file/d/1csN4CtwqyGLgC5_rPaq2SUf8f3GqrzPe/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="platinum-cta-secondary-new">
                        <Download className="h-5 w-5" />
                        Download Complete Proposal
                      </a>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Impact Statement */}
            <div className="impact-statement-box">
              <h3>{sections.sponsorship.impactStatement.title}</h3>
              <p>{sections.sponsorship.impactStatement.description}</p>
              <ul className="impact-points">
                {sections.sponsorship.impactStatement.points.map((point, index) => (
                  <li key={index}>
                    <CheckCircle className="h-5 w-5" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Sponsor Us */}
            <div className="why-sponsor-section">
              <h2 className="why-sponsor-title">{sections.sponsorship.whySponsor.title}</h2>
              <p className="why-sponsor-description">{sections.sponsorship.whySponsor.description}</p>
              
              <div className="support-helps">
                <h4>Your support helps us:</h4>
                <div className="support-grid">
                  {sections.sponsorship.whySponsor.supportHelps.map((item, index) => (
                    <div key={index} className="support-item">
                      <CheckCircle className="h-5 w-5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <p className="commitment-text">{sections.sponsorship.whySponsor.commitment}</p>
              
              <div className="why-choose-us">
                <h4>Why Sponsors Choose Us</h4>
                <div className="choose-us-grid">
                  {sections.sponsorship.whySponsor.whyChooseUs.map((reason, index) => (
                    <div key={index} className="choose-us-item">
                      <CheckCircle className="h-5 w-5" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="thank-you-box">
                <h3>{sections.sponsorship.whySponsor.thankYou.title}</h3>
                <p>{sections.sponsorship.whySponsor.thankYou.message}</p>
                <p className="closing-message">{sections.sponsorship.whySponsor.thankYou.closing}</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="wing-cta-section">
          <div className="container">
            <div className="cta-box">
              <h2 className="cta-box-title">Ready to Make an Impact?</h2>
              <p className="cta-box-text">
                Partner with us to create meaningful change and empower the next generation
              </p>
              <Link to="/contact" className="cta-box-button">
                Get in Touch
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default TakeAction;
