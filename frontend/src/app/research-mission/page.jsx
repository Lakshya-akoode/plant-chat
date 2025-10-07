'use client';

import { useEffect } from 'react';
import Header from '@/components/home/Header';
import Footer from '@/components/common/footer/Footer';

export default function ResearchMission() {
  useEffect(() => {
    // Initialize animations when component mounts
    if (typeof window !== 'undefined') {
      // Initialize WOW.js for animations
      if (window.WOW) {
        new window.WOW().init();
      }
    }
  }, []);

  return (
    <main className="main">
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section" style={{
        background: 'linear-gradient(135deg, rgba(34, 139, 34, 0.9) 0%, rgba(0, 100, 0, 0.8) 100%), url("/img/plant-leaf-forest.svg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '120px 0 80px',
        position: 'relative'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="hero-content wow fadeInUp" data-wow-delay="0.1s">
                <h1 className="hero-title" style={{
                  fontSize: '3.5rem',
                  fontWeight: '700',
                  color: '#ffffff',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)',
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                  Research Mission
                </h1>
                <p className="hero-subtitle" style={{
                  fontSize: '1.25rem',
                  color: '#f0f8f0',
                  marginBottom: '2rem',
                  lineHeight: '1.6',
                  fontWeight: '400'
                }}>
                  Advancing plant-based wellness through rigorous scientific research and evidence-based innovation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Overview Section */}
      <section className="mission-overview-section sec-pad">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="mission-content wow fadeInLeft" data-wow-delay="0.1s">
                <h2 className="section-title" style={{
                  fontSize: '2.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Our Research Mission
                </h2>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '1.5rem'
                }}>
                  At PlantChat®, we are committed to advancing the field of plant-based wellness through cutting-edge research, rigorous scientific methodology, and evidence-based innovation. Our mission is to bridge the gap between traditional plant wisdom and modern scientific understanding.
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>
                  We conduct comprehensive studies on plant compounds, their therapeutic properties, and their applications in personalized wellness, ensuring that every recommendation we provide is backed by solid scientific evidence.
                </p>
                <div className="research-stats">
                  <div className="row">
                    <div className="col-6">
                      <div className="stat-item text-center">
                        <h3 style={{
                          fontSize: '2.5rem',
                          fontWeight: '700',
                          color: '#228b22',
                          marginBottom: '0.5rem',
                          fontFamily: 'var(--accent-font)'
                        }}>
                          50+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Research Studies
                        </p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="stat-item text-center">
                        <h3 style={{
                          fontSize: '2.5rem',
                          fontWeight: '700',
                          color: '#228b22',
                          marginBottom: '0.5rem',
                          fontFamily: 'var(--accent-font)'
                        }}>
                          15+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Published Papers
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="mission-image wow fadeInRight" data-wow-delay="0.2s" style={{
                textAlign: 'center'
              }}>
                <img 
                  src="/img/plant-science.webp" 
                  alt="Research Mission" 
                  className="img-fluid" 
                  style={{
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    maxWidth: '100%'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas Section */}
      <section className="research-areas-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="section-title wow fadeInUp" data-wow-delay="0.1s" style={{
                fontSize: '2.5rem',
                fontWeight: '600',
                color: '#2c5530',
                marginBottom: '1rem',
                fontFamily: 'var(--accent-font)'
              }}>
                Our Research Focus Areas
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Comprehensive research across multiple domains of plant-based wellness
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="research-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="research-icon" style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '2rem',
                  color: '#ffffff'
                }}>
                  🧬
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Phytochemistry
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Deep analysis of plant compounds, their molecular structures, and bioactive properties to understand their therapeutic potential.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem'
                }}>
                  <li>Alkaloid research</li>
                  <li>Flavonoid analysis</li>
                  <li>Terpene studies</li>
                  <li>Phenolic compounds</li>
                </ul>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="research-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="research-icon" style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '2rem',
                  color: '#ffffff'
                }}>
                  🔬
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Clinical Studies
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Rigorous clinical trials and observational studies to validate the efficacy and safety of plant-based interventions.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem'
                }}>
                  <li>Randomized controlled trials</li>
                  <li>Longitudinal studies</li>
                  <li>Safety assessments</li>
                  <li>Efficacy measurements</li>
                </ul>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="research-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="research-icon" style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '2rem',
                  color: '#ffffff'
                }}>
                  🤖
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  AI & Machine Learning
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Advanced algorithms and machine learning models to predict plant interactions and personalize wellness recommendations.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem'
                }}>
                  <li>Predictive modeling</li>
                  <li>Pattern recognition</li>
                  <li>Personalization algorithms</li>
                  <li>Data analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Research Process Section */}
      <section className="research-process-section sec-pad">
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="section-title wow fadeInUp" data-wow-delay="0.1s" style={{
                fontSize: '2.5rem',
                fontWeight: '600',
                color: '#2c5530',
                marginBottom: '1rem',
                fontFamily: 'var(--accent-font)'
              }}>
                Our Research Process
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                A systematic approach to ensuring the highest standards of scientific rigor
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="process-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="process-number" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '1.5rem',
                  color: '#ffffff',
                  fontWeight: '700'
                }}>
                  1
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Literature Review
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Comprehensive analysis of existing research and traditional knowledge to identify research gaps and opportunities.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="process-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="process-number" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '1.5rem',
                  color: '#ffffff',
                  fontWeight: '700'
                }}>
                  2
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Hypothesis Formation
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Developing testable hypotheses based on scientific evidence and theoretical frameworks.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="process-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="process-number" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '1.5rem',
                  color: '#ffffff',
                  fontWeight: '700'
                }}>
                  3
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Data Collection
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Rigorous data collection through controlled experiments, clinical trials, and observational studies.
                </p>
              </div>
            </div>
            
            <div className="col-lg-3 col-md-6 mb-4">
              <div className="process-card wow fadeInUp" data-wow-delay="0.4s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="process-number" style={{
                  width: '60px',
                  height: '60px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  fontSize: '1.5rem',
                  color: '#ffffff',
                  fontWeight: '700'
                }}>
                  4
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Analysis & Publication
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Statistical analysis, peer review, and publication of findings to advance scientific knowledge.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section className="publications-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row">
            <div className="col-lg-12 text-center mb-5">
              <h2 className="section-title wow fadeInUp" data-wow-delay="0.1s" style={{
                fontSize: '2.5rem',
                fontWeight: '600',
                color: '#2c5530',
                marginBottom: '1rem',
                fontFamily: 'var(--accent-font)'
              }}>
                Recent Publications
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Our latest research findings published in peer-reviewed journals
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="publication-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="publication-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    "AI-Driven Personalization in Plant-Based Wellness: A Machine Learning Approach"
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Journal of Integrative Medicine • 2024
                  </p>
                </div>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '1rem'
                }}>
                  This study presents a novel machine learning framework for personalizing plant-based wellness recommendations based on individual health profiles and genetic markers.
                </p>
                <div className="publication-meta" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.9rem',
                  color: '#6c757d'
                }}>
                  <span>Impact Factor: 4.2</span>
                  <span>Citations: 23</span>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 mb-4">
              <div className="publication-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="publication-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1rem'
                }}>
                  <h4 style={{
                    fontSize: '1.3rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    "Phytochemical Analysis of Adaptogenic Plants: A Comprehensive Review"
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Phytochemistry • 2024
                  </p>
                </div>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '1rem'
                }}>
                  A comprehensive analysis of adaptogenic plant compounds and their mechanisms of action in stress response and resilience.
                </p>
                <div className="publication-meta" style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.9rem',
                  color: '#6c757d'
                }}>
                  <span>Impact Factor: 3.8</span>
                  <span>Citations: 18</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section sec-pad" style={{
        background: 'linear-gradient(135deg, #228b22 0%, #32cd32 100%)',
        color: '#ffffff'
      }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <div className="cta-content wow fadeInUp" data-wow-delay="0.1s">
                <h2 style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Join Our Research Community
                </h2>
                <p style={{
                  fontSize: '1.2rem',
                  marginBottom: '2rem',
                  opacity: '0.9'
                }}>
                  Be part of advancing plant-based wellness through cutting-edge research and innovation
                </p>
                <div className="cta-buttons">
                  <a href="/signup" className="btn btn-light me-3" style={{
                    background: '#ffffff',
                    color: '#228b22',
                    padding: '15px 35px',
                    borderRadius: '30px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    marginRight: '1rem'
                  }}>
                    Participate in Studies
                  </a>
                  <a href="/contact-us" className="btn btn-outline-light" style={{
                    border: '2px solid #ffffff',
                    color: '#ffffff',
                    padding: '15px 35px',
                    borderRadius: '30px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '1.1rem',
                    transition: 'all 0.3s ease',
                    display: 'inline-block',
                    background: 'transparent'
                  }}>
                    Collaborate with Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
