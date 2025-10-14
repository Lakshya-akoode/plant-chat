'use client';

import { useEffect } from 'react';
import Image from "next/image";
import Link from "next/link";
import Header from '@/components/home/Header';
import Footer from '@/components/common/footer/Footer';

export default function AdvancedEducation() {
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
      
      {/* Page Header Start */}
      <div className="page-header parallaxie" style={{
        backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 100%), url("/img/plant-leaf.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'bottom center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
        padding: '120px 0 80px',
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              {/* Page Header Box Start */}
              <div className="page-header-box">
                <h1 className="text-anime-style-2" data-cursor="-opaque" style={{
                  color: '#ffffff',
                  textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                  fontSize: '3.5rem',
                  fontWeight: '700',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Advanced Education
                </h1>
                <nav className="wow fadeInUp">
                  <ol className="breadcrumb" style={{ 
                    // backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    padding: '10px 20px',
                    borderRadius: '25px',
                    // backdropFilter: 'blur(10px)'
                  }}>
                    <li className="breadcrumb-item">
                      <Link href="./" style={{ color: '#ffffff', textDecoration: 'none' }}>home</Link>
                    </li>
                    <li
                      className="breadcrumb-item active"
                      aria-current="page"
                      style={{ color: '#e2e8f0' }}
                    >
                      Advanced Education
                    </li>
                  </ol>
                </nav>
              </div>
              {/* Page Header Box End */}
            </div>
          </div>
        </div>
      </div>
      {/* Page Header End */}

      {/* Education Overview Section */}
      <section className="education-overview-section sec-pad">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="education-content wow fadeInLeft" data-wow-delay="0.1s">
                <h2 className="section-title" style={{
                  fontSize: '2.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Empowering Through Knowledge
                </h2>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '1.5rem'
                }}>
                  Our Advanced Education program is designed for healthcare professionals, wellness practitioners, and serious students who want to deepen their understanding of plant-based medicine and integrative wellness approaches.
                </p>
                <p style={{
                  fontSize: '1.1rem',
                  color: '#6c757d',
                  lineHeight: '1.8',
                  marginBottom: '2rem'
                }}>
                  Through evidence-based curricula, hands-on learning experiences, and expert mentorship, we provide the knowledge and skills needed to become a leader in the field of plant-based wellness.
                </p>
                <div className="education-stats">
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
                          500+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Graduates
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
                          25+
                        </h3>
                        <p style={{
                          color: '#6c757d',
                          margin: '0',
                          fontWeight: '500'
                        }}>
                          Courses
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="education-image wow fadeInRight" data-wow-delay="0.2s" style={{
                textAlign: 'center'
              }}>
                <img 
                  src="/img/empowering-balance.webp" 
                  alt="Advanced Education" 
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

      {/* Program Tracks Section */}
      <section className="program-tracks-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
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
                Program Tracks
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Choose the educational path that aligns with your professional goals
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="program-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="program-icon" style={{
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
                  🏥
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Healthcare Professional
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Advanced training for doctors, nurses, and healthcare practitioners seeking to integrate plant-based approaches into clinical practice.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Clinical applications</li>
                  <li>Drug-herb interactions</li>
                  <li>Evidence-based protocols</li>
                  <li>Continuing education credits</li>
                </ul>
                <div className="program-duration" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  Duration: 6-12 months
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="program-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="program-icon" style={{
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
                  🌿
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Wellness Practitioner
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Comprehensive training for wellness coaches, herbalists, and alternative medicine practitioners.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Plant identification</li>
                  <li>Preparation methods</li>
                  <li>Client consultation</li>
                  <li>Business development</li>
                </ul>
                <div className="program-duration" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  Duration: 4-8 months
                </div>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="program-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2.5rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="program-icon" style={{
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
                  🎓
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Research Scholar
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Advanced research training for students and professionals interested in plant-based medicine research.
                </p>
                <ul style={{
                  textAlign: 'left',
                  color: '#6c757d',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Research methodology</li>
                  <li>Data analysis</li>
                  <li>Publication skills</li>
                  <li>Grant writing</li>
                </ul>
                <div className="program-duration" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  Duration: 12-18 months
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Curriculum Section */}
      <section className="curriculum-section sec-pad">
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
                Course Curriculum
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Comprehensive modules covering all aspects of plant-based wellness
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="curriculum-module wow fadeInLeft" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="module-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    Foundation Module
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Core Principles • 8 weeks
                  </p>
                </div>
                <ul style={{
                  color: '#6c757d',
                  lineHeight: '1.8',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Introduction to Plant-Based Medicine</li>
                  <li>Pharmacognosy and Plant Chemistry</li>
                  <li>Safety and Contraindications</li>
                  <li>Quality Control and Standardization</li>
                  <li>Ethical Sourcing and Sustainability</li>
                </ul>
                <div className="module-credits" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  40 Continuing Education Credits
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 mb-4">
              <div className="curriculum-module wow fadeInRight" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="module-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    Clinical Applications
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Advanced Practice • 12 weeks
                  </p>
                </div>
                <ul style={{
                  color: '#6c757d',
                  lineHeight: '1.8',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Disease-Specific Protocols</li>
                  <li>Drug-Herb Interactions</li>
                  <li>Patient Assessment and Monitoring</li>
                  <li>Case Study Analysis</li>
                  <li>Clinical Decision Making</li>
                </ul>
                <div className="module-credits" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  60 Continuing Education Credits
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 mb-4">
              <div className="curriculum-module wow fadeInLeft" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="module-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    Research Methods
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Scientific Inquiry • 10 weeks
                  </p>
                </div>
                <ul style={{
                  color: '#6c757d',
                  lineHeight: '1.8',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Research Design and Methodology</li>
                  <li>Data Collection and Analysis</li>
                  <li>Statistical Methods</li>
                  <li>Literature Review Techniques</li>
                  <li>Publication and Presentation</li>
                </ul>
                <div className="module-credits" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  50 Continuing Education Credits
                </div>
              </div>
            </div>
            
            <div className="col-lg-6 mb-4">
              <div className="curriculum-module wow fadeInRight" data-wow-delay="0.4s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                border: '1px solid #e9ecef'
              }}>
                <div className="module-header" style={{
                  borderBottom: '2px solid #f1f3f4',
                  paddingBottom: '1rem',
                  marginBottom: '1.5rem'
                }}>
                  <h4 style={{
                    fontSize: '1.4rem',
                    fontWeight: '600',
                    color: '#2c5530',
                    marginBottom: '0.5rem',
                    fontFamily: 'var(--accent-font)'
                  }}>
                    Capstone Project
                  </h4>
                  <p style={{
                    color: '#228b22',
                    fontWeight: '500',
                    marginBottom: '0',
                    fontSize: '0.95rem'
                  }}>
                    Practical Application • 6 weeks
                  </p>
                </div>
                <ul style={{
                  color: '#6c757d',
                  lineHeight: '1.8',
                  fontSize: '0.95rem',
                  paddingLeft: '1.2rem',
                  marginBottom: '1.5rem'
                }}>
                  <li>Independent Research Project</li>
                  <li>Mentorship and Guidance</li>
                  <li>Professional Presentation</li>
                  <li>Portfolio Development</li>
                  <li>Certification Assessment</li>
                </ul>
                <div className="module-credits" style={{
                  color: '#228b22',
                  fontWeight: '600',
                  fontSize: '0.9rem'
                }}>
                  30 Continuing Education Credits
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section className="faculty-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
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
                Expert Faculty
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Learn from leading experts in plant-based medicine and integrative wellness
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="faculty-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="faculty-image" style={{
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
                  👩‍⚕️
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Dr. Maria Santos
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  Director of Clinical Education
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Board-certified integrative medicine physician with 20+ years of experience in plant-based therapeutics and clinical research.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="faculty-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="faculty-image" style={{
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
                  👨‍🔬
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Prof. James Wilson
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  Head of Research Education
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  PhD in Pharmacognosy and former research director at major pharmaceutical companies, specializing in natural product research.
                </p>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="faculty-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="faculty-image" style={{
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
                  👩‍🌾
                </div>
                <h4 style={{
                  fontSize: '1.3rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '0.5rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Dr. Sarah Green
                </h4>
                <p style={{
                  color: '#228b22',
                  fontWeight: '500',
                  marginBottom: '1rem'
                }}>
                  Master Herbalist & Educator
                </p>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  fontSize: '0.95rem',
                  marginBottom: '0'
                }}>
                  Certified clinical herbalist with 15+ years of practice, specializing in traditional medicine systems and sustainable plant cultivation.
                </p>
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
                  Start Your Advanced Education Journey
                </h2>
                <p style={{
                  fontSize: '1.2rem',
                  marginBottom: '2rem',
                  opacity: '0.9'
                }}>
                  Join our community of healthcare professionals and wellness practitioners advancing plant-based medicine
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
                    Apply Now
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
                    Request Information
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
