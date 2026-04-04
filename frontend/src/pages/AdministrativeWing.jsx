import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/card';
import { administrativeWingData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { TrendingUp, CheckCircle, Download, Sparkles, Award, Users, Briefcase } from 'lucide-react';

const AdministrativeWing = () => {
  const { title, subtitle, heroDescription, sections } = administrativeWingData;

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
        <section className="page-hero wing-hero-admin">
          <div className="container">
            <h1 className="page-title">{title}</h1>
            <p className="page-subtitle">{subtitle}</p>
            <p className="wing-hero-description">{heroDescription}</p>
          </div>
        </section>

        {/* Marketing Packages Section */}
        <section className="wing-section marketing-packages-section">
          <div className="container">
            <div className="wing-section-header">
              <TrendingUp className="h-12 w-12 section-icon" />
              <h2 className="section-title">{sections.marketingPackages.title}</h2>
              <p className="section-subtitle">{sections.marketingPackages.description}</p>
            </div>
            
            <div className="marketing-packages-grid">
              {sections.marketingPackages.packages.map((pkg) => (
                <Card key={pkg.id} className={`marketing-package-card ${getColorClass(pkg.color)}`}>
                  {pkg.badge && (
                    <div className="package-badge">
                      <Sparkles className="h-4 w-4" />
                      {pkg.badge}
                    </div>
                  )}
                  
                  {pkg.badge && (
                <div className="package-badge">
                  <Sparkles className="h-4 w-4" />
                  {pkg.badge}
                </div>
              )}
              
              <div className="package-header">
                    <h3 className="package-name">{pkg.name}</h3>
                    <div className="package-pricing">
                      <span className="original-price">₹{pkg.originalPrice.toLocaleString()}</span>
                      <span className="current-price">₹{pkg.price.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  <p className="package-tagline">{pkg.tagline}</p>
                  
                  {pkg.badge && (
                    <div className="package-badge">
                      <Sparkles className="h-4 w-4" />
                      {pkg.badge}
                    </div>
                  )}
                  
                  <div className="package-features">
                    {pkg.features.map((feature, index) => (
                      <div key={index} className="feature-item">
                        <CheckCircle className="h-5 w-5 feature-check" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <p className="package-description">{pkg.description}</p>
                  
                  <div className="package-actions">
                    <Link to="/contact" className="package-btn-primary">
                      Get Started
                    </Link>
                    <a href="https://drive.google.com/file/d/1csN4CtwqyGLgC5_rPaq2SUf8f3GqrzPe/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="package-btn-secondary">
                      <Download className="h-4 w-4" />
                      Download Brochure
                    </a>
                  </div>
                </Card>
              ))}
            </div>

            {/* Premium Package - Title Marketing Partner */}
            <div className="premium-package-container">
              <Card className="premium-package-card">
                <div className="premium-badge-large">
                  <Award className="h-8 w-8" />
                  <span>FLAGSHIP PACKAGE</span>
                </div>
                
                <h3 className="premium-package-name">{sections.marketingPackages.premiumPackage.name}</h3>
                <div className="premium-pricing">
                  <span className="premium-price">₹{sections.marketingPackages.premiumPackage.price.toLocaleString()}</span>
                </div>
                
                <p className="premium-tagline">{sections.marketingPackages.premiumPackage.tagline}</p>
                
                {sections.marketingPackages.premiumPackage.badge && (
                  <div className="premium-special-badge">
                    <Users className="h-5 w-5" />
                    {sections.marketingPackages.premiumPackage.badge}
                  </div>
                )}
                
                <div className="premium-features">
                  {sections.marketingPackages.premiumPackage.features.map((feature, index) => (
                    <div key={index} className="premium-feature-item">
                      <CheckCircle className="h-5 w-5 premium-feature-check" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <p className="premium-description">{sections.marketingPackages.premiumPackage.description}</p>
                
                <div className="premium-actions">
                  <Link to="/contact" className="premium-btn-primary">
                    Let's Talk Partnership
                  </Link>
                  <a href="https://drive.google.com/file/d/1csN4CtwqyGLgC5_rPaq2SUf8f3GqrzPe/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" className="premium-btn-secondary">
                    <Download className="h-5 w-5" />
                    Download Complete Package Details
                  </a>
                </div>
              </Card>
            </div>

            {/* Power Line Note */}
            <div className="power-line-note">
              <div className="power-line-icon">⚡</div>
              <h4>POWER LINE</h4>
              <p>From ₹4,999 onwards, every brand is assigned a <strong>dedicated marketing strategist</strong>, and from ₹50,000 onwards, a <strong>public spokesperson</strong>, ensuring your campaign is strategically executed, professionally represented, and built for maximum reach, engagement, and conversion.</p>
            </div>
          </div>
        </section>


        {/* Final CTA */}
        <section className="wing-cta-section">
          <div className="container">
            <div className="cta-box">
              <h2 className="cta-box-title">Ready to Amplify Your Brand?</h2>
              <p className="cta-box-text">
                Let's discuss how we can help you reach thousands of engaged youth and build real influence
              </p>
              <Link to="/contact" className="cta-box-button">
                Get in Touch
              </Link>
            </div>
          </div>
        </section>

        {/* Careers Section */}
        <section className="careers-opportunities-section">
          <div className="container">
            <div className="careers-header">
              <Briefcase className="h-12 w-12 section-icon" />
              <h2 className="section-title">{sections.careers.title}</h2>
              <p className="section-subtitle">{sections.careers.subtitle}</p>
              <p className="careers-description">{sections.careers.description}</p>
            </div>

            {/* Internships Subsection */}
            <div className="careers-subsection">
              <h3 className="careers-subsection-title">
                <Users className="h-8 w-8" />
                Internship Opportunities
              </h3>
              <div className="careers-grid">
                {sections.careers.internships.map((internship) => (
                  <Card key={internship.id} className="career-opportunity-card">
                    <div className="career-card-header">
                      <h4 className="career-position-title">{internship.title}</h4>
                      <div className="career-tags">
                        <span className="career-tag-type">{internship.type}</span>
                        <span className="career-tag-location">{internship.location}</span>
                      </div>
                    </div>
                    
                    <div className="career-details">
                      <div className="career-detail-item">
                        <strong>Duration:</strong> {internship.duration}
                      </div>
                      <div className="career-detail-item">
                        <strong>Stipend:</strong> {internship.stipend}
                      </div>
                    </div>

                    <div className="career-section">
                      <h5 className="career-section-title">Requirements</h5>
                      <ul className="career-list">
                        {internship.requirements.map((req, index) => (
                          <li key={index}>
                            <CheckCircle className="h-4 w-4" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="career-section">
                      <h5 className="career-section-title">Responsibilities</h5>
                      <ul className="career-list">
                        {internship.responsibilities.map((resp, index) => (
                          <li key={index}>
                            <CheckCircle className="h-4 w-4" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/contact" className="career-apply-button">
                      Apply Now
                    </Link>
                  </Card>
                ))}
              </div>
            </div>

            {/* Jobs Subsection */}
            <div className="careers-subsection">
              <h3 className="careers-subsection-title">
                <Briefcase className="h-8 w-8" />
                Full-Time Positions
              </h3>
              <div className="careers-grid">
                {sections.careers.jobs.map((job) => (
                  <Card key={job.id} className="career-opportunity-card career-job-card">
                    <div className="career-card-header">
                      <h4 className="career-position-title">{job.title}</h4>
                      <div className="career-tags">
                        <span className="career-tag-type-job">{job.type}</span>
                        <span className="career-tag-location">{job.location}</span>
                      </div>
                    </div>
                    
                    <div className="career-details">
                      <div className="career-detail-item">
                        <strong>Experience:</strong> {job.experience}
                      </div>
                      <div className="career-detail-item">
                        <strong>Salary:</strong> {job.salary}
                      </div>
                    </div>

                    <div className="career-section">
                      <h5 className="career-section-title">Requirements</h5>
                      <ul className="career-list">
                        {job.requirements.map((req, index) => (
                          <li key={index}>
                            <CheckCircle className="h-4 w-4" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="career-section">
                      <h5 className="career-section-title">Responsibilities</h5>
                      <ul className="career-list">
                        {job.responsibilities.map((resp, index) => (
                          <li key={index}>
                            <CheckCircle className="h-4 w-4" />
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link to="/contact" className="career-apply-button career-apply-button-job">
                      Apply for Position
                    </Link>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default AdministrativeWing;
