import React from 'react';
import { Card } from '../components/ui/card';
import { partnershipsData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { CheckCircle, Building2, Calendar, Award } from 'lucide-react';

const Partnerships = () => {
  return (
    <>
      <Header />
      <div className="page-content">
        {/* Page Hero */}
        <section className="page-hero">
          <div className="container">
            <h1 className="page-title">{partnershipsData.title}</h1>
            <p className="page-subtitle">{partnershipsData.subtitle}</p>
          </div>
        </section>

        {/* Partnerships Grid */}
        <section className="partnerships-section">
          <div className="container">
            <div className="partnerships-grid">
              {partnershipsData.partnerships.map((partnership) => (
                <Card key={partnership.id} className="partnership-card">
                  <div className="partnership-header">
                    <Building2 className="h-10 w-10 partnership-icon" />
                    <div className="partnership-badge">{partnership.status}</div>
                  </div>
                  <h3 className="partnership-org">{partnership.organization}</h3>
                  <div className="partnership-meta">
                    <span className="partnership-type">{partnership.type}</span>
                    <span className="partnership-year">
                      <Calendar className="h-4 w-4" />
                      {partnership.year}
                    </span>
                  </div>
                  <p className="partnership-description">{partnership.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* MOU Section */}
        <section className="mou-section">
          <div className="container">
            <div className="mou-content">
              <div className="mou-header">
                <Award className="h-12 w-12 mou-icon" />
                <h2 className="section-title">{partnershipsData.mouSection.title}</h2>
              </div>
              <p className="mou-description">{partnershipsData.mouSection.description}</p>
              
              <div className="mou-benefits">
                <h3 className="mou-benefits-title">Benefits of Our Partnerships:</h3>
                <div className="benefits-grid">
                  {partnershipsData.mouSection.benefits.map((benefit, index) => (
                    <div key={index} className="benefit-item">
                      <CheckCircle className="h-5 w-5 benefit-icon" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partnership CTA */}
        <section className="partnership-cta-section">
          <div className="container">
            <div className="cta-box">
              <h2 className="cta-box-title">Interested in Partnering with Us?</h2>
              <p className="cta-box-text">
                Let's collaborate to create meaningful impact in digital literacy and youth empowerment
              </p>
              <a href="/contact" className="cta-box-button">
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Partnerships;
