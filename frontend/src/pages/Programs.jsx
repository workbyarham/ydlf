import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Globe, BookOpen, Handshake, Rocket, FileText, Video, Users, Download, Award } from 'lucide-react';
import { programsData } from '../mock/data';
import Header from '../components/Header';
import Footer from '../components/Footer';

const iconMap = {
  Globe, BookOpen, Handshake, Rocket, FileText, Video, Users, Award
};

const Programs = () => {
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
            <h1 className="page-title">{programsData.title}</h1>
            <p className="page-subtitle">{programsData.subtitle}</p>
          </div>
        </section>

        {/* Programs Grid */}
        <section className="programs-detail-section">
          <div className="container">
            <h2 className="section-title">Our Programs</h2>
            <div className="programs-grid">
              {programsData.programs.map((program) => (
                <Card key={program.id} className="program-card-detail">
                  <CardHeader>
                    <div className="program-icon-large">
                      <Icon name={program.icon} className="h-12 w-12" />
                    </div>
                    <CardTitle className="program-card-title">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="program-card-description">
                      {program.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section className="resources-section">
          <div className="container">
            <h2 className="section-title">Learning Resources</h2>
            <p className="section-subtitle">Free educational materials and guides to support your learning journey</p>
            
            <div className="resources-grid">
              {programsData.resourceCategories.map((category) => (
                <Card key={category.id} className="resource-category-card">
                  <CardHeader>
                    <div className="resource-icon">
                      <Icon name={category.icon} className="h-10 w-10" />
                    </div>
                    <CardTitle className="resource-category-title">{category.category}</CardTitle>
                    <CardDescription className="resource-category-desc">
                      {category.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="resource-list">
                      {category.resources.map((resource, index) => (
                        <li key={index} className="resource-item">
                          <FileText className="h-4 w-4 resource-item-icon" />
                          <span>{resource}</span>
                        </li>
                      ))}
                    </ul>
                    <button className="resource-download-btn">
                      <Download className="h-4 w-4" />
                      Access Resources
                    </button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="programs-cta">
          <div className="container">
            <div className="cta-box">
              <h2 className="cta-box-title">Need More Resources?</h2>
              <p className="cta-box-text">
                Contact us to request specific learning materials or suggest new resources
              </p>
              <a href="https://linktr.ee/ydlf" target="_blank" rel="noopener noreferrer" className="cta-box-button">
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

export default Programs;
