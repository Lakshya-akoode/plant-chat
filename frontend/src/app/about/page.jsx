'use client';

import { useEffect } from 'react';
import Header from '@/components/home/Header';
import Footer from '@/components/common/footer/Footer';

export default function About() {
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
                  About PlantChat®
                </h1>
                <p className="hero-subtitle" style={{
                  fontSize: '1.25rem',
                  color: '#f0f8f0',
                  marginBottom: '2rem',
                  lineHeight: '1.6',
                  fontWeight: '400'
                }}>
                  Nourishing the Master Regulator: Real-time, evidence-informed guidance on plant-based wellness
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section sec-pad">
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
                  Our Mission
                </h2>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '1.5rem'
                }}>
                  At PlantChat®, we believe that plants hold the key to optimal health and wellness. Our mission is to bridge the gap between ancient plant wisdom and modern scientific research, providing you with personalized, evidence-based guidance for your plant-based wellness journey.
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>
                  We're committed to empowering individuals to take control of their health through the power of plants, backed by cutting-edge AI technology and comprehensive research.
                </p>
                <div className="mission-stats">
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
                          10K+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Active Users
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
                          500+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Plant Species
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
                  src="/img/about-us.webp" 
                  alt="PlantChat Mission" 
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

      {/* Values Section */}
      <section className="values-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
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
                Our Core Values
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                The principles that guide everything we do at PlantChat®
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="value-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="value-icon" style={{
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
                  Evidence-Based
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '0'
                }}>
                  Every recommendation is backed by scientific research and peer-reviewed studies to ensure accuracy and effectiveness.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="value-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="value-icon" style={{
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
                  🎯
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Personalized
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '0'
                }}>
                  Our AI technology creates customized wellness plans tailored to your unique health profile, goals, and preferences.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="value-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="value-icon" style={{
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
                  🌱
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Sustainable
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '0'
                }}>
                  We promote sustainable wellness practices that benefit both your health and the environment for future generations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section sec-pad">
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
                Meet Our Team
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Passionate experts dedicated to advancing plant-based wellness
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="team-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="team-image" style={{
                  width: '120px',
                  height: '120px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  margin: '0 auto 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  color: '#ffffff'
                }}>
                  👨‍⚕️
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Dr. Sarah Chen
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  Chief Medical Officer
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Board-certified physician with 15+ years in integrative medicine and plant-based nutrition research.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="team-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="team-image" style={{
                  width: '120px',
                  height: '120px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  margin: '0 auto 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  color: '#ffffff'
                }}>
                  👩‍🔬
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Dr. Michael Rodriguez
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  Head of Research
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  PhD in Plant Biology with expertise in phytochemistry and natural product research for wellness applications.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="team-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="team-image" style={{
                  width: '120px',
                  height: '120px',
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  borderRadius: '50%',
                  margin: '0 auto 1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  color: '#ffffff'
                }}>
                  👨‍💻
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Alex Thompson
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  AI Technology Lead
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Machine learning expert specializing in healthcare AI and personalized recommendation systems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="story-image wow fadeInLeft" data-wow-delay="0.1s" style={{
                textAlign: 'center'
              }}>
                <img 
                  src="/img/plant-science.webp" 
                  alt="PlantChat Story" 
                  className="img-fluid" 
                  style={{
                    borderRadius: '15px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    maxWidth: '100%'
                  }}
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="story-content wow fadeInRight" data-wow-delay="0.2s">
                <h2 className="section-title" style={{
                  fontSize: '2.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Our Story
                </h2>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '1.5rem'
                }}>
                  PlantChat® was born from a simple yet powerful realization: the disconnect between traditional plant-based healing wisdom and modern scientific understanding was preventing people from accessing the full potential of botanical wellness.
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '1.5rem'
                }}>
                  Founded in 2020 by a team of medical professionals, plant scientists, and technology experts, we set out to create a platform that would bridge this gap, making evidence-based plant wellness accessible to everyone.
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>
                  Today, we're proud to serve thousands of users worldwide, helping them discover the transformative power of plants through personalized, science-backed recommendations.
                </p>
                <a href="/how-to-use" className="btn btn-primary" style={{
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  border: 'none',
                  padding: '15px 35px',
                  borderRadius: '30px',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease',
                  display: 'inline-block'
                }}>
                  Learn How to Use PlantChat
                </a>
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
                  Join Our Mission
                </h2>
                <p style={{
                  fontSize: '1.2rem',
                  marginBottom: '2rem',
                  opacity: '0.9'
                }}>
                  Be part of the plant-based wellness revolution and discover your path to optimal health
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
                    Start Your Journey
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
                    Get in Touch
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
