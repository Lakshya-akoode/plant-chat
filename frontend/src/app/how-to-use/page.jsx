'use client';

import { useEffect } from 'react';
import Header from '@/components/home/Header';
import Footer from '@/components/common/footer/Footer';

export default function HowToUse() {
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
    <main className="main" style={{ marginBottom: 0, paddingBottom: 0 }}>
      <Header />
      
      {/* Hero Section */}
      <section className="hero-section" style={{
        background: 'linear-gradient(135deg, rgba(34, 139, 34, 0.4) 0%, rgba(0, 100, 0, 0.3) 100%), url("/img/plant-science.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        padding: '120px 0 80px',
        position: 'relative',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center'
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
                  textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                  lineHeight: '1.2'
                }}>
                  How To Use PlantChat®
                </h1>
                <p className="hero-subtitle" style={{
                  fontSize: '1.3rem',
                  color: '#ffffff',
                  marginBottom: '2rem',
                  lineHeight: '1.6',
                  fontWeight: '400',
                  textShadow: '0 2px 4px rgba(0,0,0,0.4)',
                  maxWidth: '700px',
                  margin: '0 auto 2rem'
                }}>
                  Your comprehensive guide to maximizing plant-based wellness with our AI-powered platform
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      {/* <section className="getting-started-section sec-pad" style={{ backgroundColor: '#f8f9fa' }}>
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
                Getting Started
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Follow these simple steps to begin your plant-based wellness journey
              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="step-card wow fadeInUp" data-wow-delay="0.1s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="step-icon" style={{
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
                  1
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Create Your Account
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Sign up for a free account to access personalized plant-based wellness recommendations and track your progress.
                </p>
                <a href="/signup" className="btn btn-primary" style={{
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  border: 'none',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}>
                  Get Started
                </a>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="step-card wow fadeInUp" data-wow-delay="0.2s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="step-icon" style={{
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
                  2
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Complete Your Profile
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Fill out our comprehensive questionnaire to help us understand your health goals, dietary preferences, and lifestyle.
                </p>
                <a href="/master-profile-questionnaire" className="btn btn-outline-primary" style={{
                  border: '2px solid #228b22',
                  color: '#228b22',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  textDecoration: 'none',
                  fontWeight: '500',
                  transition: 'all 0.3s ease',
                  background: 'transparent'
                }}>
                  Complete Profile
                </a>
              </div>
            </div>
            
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="step-card wow fadeInUp" data-wow-delay="0.3s" style={{
                background: '#ffffff',
                padding: '2rem',
                borderRadius: '15px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
                textAlign: 'center',
                height: '100%',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}>
                <div className="step-icon" style={{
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
                  3
                </div>
                <h4 style={{
                  fontSize: '1.5rem',
                  fontWeight: '600',
                  color: '#2c5530',
                  marginBottom: '1rem',
                  fontFamily: 'var(--accent-font)'
                }}>
                  Get Personalized Recommendations
                </h4>
                <p style={{
                  color: '#6c757d',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem'
                }}>
                  Receive AI-powered plant-based wellness recommendations tailored to your unique profile and health objectives.
                </p>
                <a href="/signin" className="btn btn-primary" style={{
                  background: 'linear-gradient(135deg, #228b22, #32cd32)',
                  border: 'none',
                  padding: '12px 30px',
                  borderRadius: '25px',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}>
                  View Recommendations
                </a>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Features Section */}
      <section className="features-section sec-pad">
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
                How to Use 
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Your wellness journey made simple — from effortless sign-up to deeply personalized insights, Plant Chat® guides you every step of the way.
                Discover a seamless experience where your goals, habits, and preferences shape the guidance you receive.

              </p>
            </div>
          </div>
          
          <div className="row">
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="feature-card wow fadeInLeft" data-wow-delay="0.1s" style={{
                background: '#E9F6E9',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                height: '100%',
                border: 'none',
                position: 'relative',
                overflow: 'hidden',
                clipPath: 'polygon(0% 0%, calc(100% - 30px) 0%, 100% 30px, 100% 100%, 0% 100%)'
              }}>
                <div className="feature-icon" style={{
                  width: '50px',
                  height: '50px',
                  background: 'transparent',
                  border: '2px solid #228b22',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                  color: '#228b22'
                }}>
                  👤
                </div>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#3C4043',
                  marginBottom: '1rem',
                  fontFamily: 'var(--default-font)',
                  lineHeight: '1.3'
                }}>
                  Create Your Profile 
                </h4>
                <p style={{
                  color: '#5F6368',
                  lineHeight: '1.8',
                  marginBottom: '0',
                  fontSize: '0.95rem',
                  wordSpacing: '0.1em',
                  letterSpacing: '0.02em'
                }}>
                  Start your journey by signing up and creating your personalized wellness profile.
                  Tell us about your daily lifestyle, fitness goals, nutrition habits, and health priorities.
                  The more we know about you, the better we can tailor insights, tips, and recommendations to help you feel your best every day.

                </p>
              </div>
            </div>
            
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="feature-card wow fadeInRight" data-wow-delay="0.2s" style={{
                background: '#E9F6E9',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                height: '100%',
                border: 'none',
                position: 'relative',
                overflow: 'hidden',
                clipPath: 'polygon(0% 0%, calc(100% - 30px) 0%, 100% 30px, 100% 100%, 0% 100%)'
              }}>
                <div className="feature-icon" style={{
                  width: '50px',
                  height: '50px',
                  background: 'transparent',
                  border: '2px solid #228b22',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                  color: '#228b22'
                }}>
                  📋
                </div>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#3C4043',
                  marginBottom: '1rem',
                  fontFamily: 'var(--default-font)',
                  lineHeight: '1.3'
                }}>
                  Join Quick Surveys 
                </h4>
                <p style={{
                  color: '#5F6368',
                  lineHeight: '1.8',
                  marginBottom: '0',
                  fontSize: '0.95rem',
                  wordSpacing: '0.1em',
                  letterSpacing: '0.02em'
                }}>
                  Participate in short, engaging surveys designed to capture your unique experiences with plant-based wellness and holistic therapies.
                  Share how these remedies fit into your lifestyle, what works best for you, and how they impact your overall well-being.
                  Your responses help us understand real-world experiences and shape better, more personalized wellness solutions for everyone.

                </p>
              </div>
            </div>
            
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="feature-card wow fadeInLeft" data-wow-delay="0.3s" style={{
                background: '#E9F6E9',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                height: '100%',
                border: 'none',
                position: 'relative',
                overflow: 'hidden',
                clipPath: 'polygon(0% 0%, calc(100% - 30px) 0%, 100% 30px, 100% 100%, 0% 100%)'
              }}>
                <div className="feature-icon" style={{
                  width: '50px',
                  height: '50px',
                  background: 'transparent',
                  border: '2px solid #228b22',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                  color: '#228b22'
                }}>
                  💡
                </div>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#3C4043',
                  marginBottom: '1rem',
                  fontFamily: 'var(--default-font)',
                  lineHeight: '1.3'
                }}>
                  Receive Insights
                </h4>
                <p style={{
                  color: '#5F6368',
                  lineHeight: '1.8',
                  marginBottom: '0',
                  fontSize: '0.95rem',
                  wordSpacing: '0.1em',
                  letterSpacing: '0.02em'
                }}>
                  Get personalized, AI-informed guidance crafted from real data, global research, and the shared wisdom of our wellness community.
                  Our intelligent system analyzes your habits, preferences, and goals to deliver insights that truly fit your lifestyle.
                  Backed by science and collective experience, each recommendation empowers you to make mindful, effective choices for lasting well-being.

                </p>
              </div>
            </div>
            
            <div className="col-lg-6 col-md-6 mb-4">
              <div className="feature-card wow fadeInRight" data-wow-delay="0.4s" style={{
                background: '#E9F6E9',
                padding: '2.5rem',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                height: '100%',
                border: 'none',
                position: 'relative',
                overflow: 'hidden',
                clipPath: 'polygon(0% 0%, calc(100% - 30px) 0%, 100% 30px, 100% 100%, 0% 100%)'
              }}>
                <div className="feature-icon" style={{
                  width: '50px',
                  height: '50px',
                  background: 'transparent',
                  border: '2px solid #228b22',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                  fontSize: '1.5rem',
                  color: '#228b22'
                }}>
                  📈
                </div>
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#3C4043',
                  marginBottom: '1rem',
                  fontFamily: 'var(--default-font)',
                  lineHeight: '1.3'
                }}>
                  Track & Grow
                </h4>
                <p style={{
                  color: '#5F6368',
                  lineHeight: '1.8',
                  marginBottom: '0',
                  fontSize: '0.95rem',
                  wordSpacing: '0.1em',
                  letterSpacing: '0.02em'
                }}>
                  Monitor your progress effortlessly and discover what truly works best for your mind, body, and lifestyle.
                 Track your improvements over time, celebrate milestones, and stay motivated with personalized insights.
                 Connect with a supportive community of like-minded individuals who share your goals, challenges, and passion for holistic wellness.

                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      {/* <section className="faq-section sec-pad" style={{ backgroundColor: '#f8f9fa', marginBottom: 0, paddingBottom: '50px' }}>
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
                Frequently Asked Questions
              </h2>
              <p className="section-subtitle wow fadeInUp" data-wow-delay="0.2s" style={{
                fontSize: '1.1rem',
                color: '#6c757d',
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                Find answers to common questions about using PlantChat®
              </p>
            </div>
          </div>
          
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="faq-container">
                <div className="faq-item wow fadeInUp" data-wow-delay="0.1s" style={{
                  background: '#ffffff',
                  marginBottom: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}>
                  <div className="faq-question" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                    borderBottom: '1px solid #e9ecef',
                    cursor: 'pointer'
                  }}>
                    <h5 style={{
                      margin: '0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2c5530',
                      fontFamily: 'var(--accent-font)'
                    }}>
                      What dermatology treatments do you offer?
                    </h5>
                  </div>
                  <div className="faq-answer" style={{
                    padding: '1.5rem',
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.
                  </div>
                </div>
                
                <div className="faq-item wow fadeInUp" data-wow-delay="0.2s" style={{
                  background: '#ffffff',
                  marginBottom: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}>
                  <div className="faq-question" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                    borderBottom: '1px solid #e9ecef',
                    cursor: 'pointer'
                  }}>
                    <h5 style={{
                      margin: '0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2c5530',
                      fontFamily: 'var(--accent-font)'
                    }}>
                      How do I know which treatment is right for me ?
                    </h5>
                  </div>
                  <div className="faq-answer" style={{
                    padding: '1.5rem',
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.
                  </div>
                </div>
                
                <div className="faq-item wow fadeInUp" data-wow-delay="0.3s" style={{
                  background: '#ffffff',
                  marginBottom: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}>
                  <div className="faq-question" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                    borderBottom: '1px solid #e9ecef',
                    cursor: 'pointer'
                  }}>
                    <h5 style={{
                      margin: '0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2c5530',
                      fontFamily: 'var(--accent-font)'
                    }}>
                      Are the treatments safe for all skin types ?
                    </h5>
                  </div>
                  <div className="faq-answer" style={{
                    padding: '1.5rem',
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.
                  </div>
                </div>
                
                <div className="faq-item wow fadeInUp" data-wow-delay="0.4s" style={{
                  background: '#ffffff',
                  marginBottom: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}>
                  <div className="faq-question" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                    borderBottom: '1px solid #e9ecef',
                    cursor: 'pointer'
                  }}>
                    <h5 style={{
                      margin: '0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2c5530',
                      fontFamily: 'var(--accent-font)'
                    }}>
                      How long does a typical treatment session takes ? 
                    </h5>
                  </div>
                  <div className="faq-answer" style={{
                    padding: '1.5rem',
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.
                  </div>
                </div>

                <div className="faq-item wow fadeInUp" data-wow-delay="0.4s" style={{
                  background: '#ffffff',
                  marginBottom: '1rem',
                  borderRadius: '10px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  overflow: 'hidden'
                }}>
                  <div className="faq-question" style={{
                    padding: '1.5rem',
                    background: 'linear-gradient(135deg, #f8f9fa, #ffffff)',
                    borderBottom: '1px solid #e9ecef',
                    cursor: 'pointer'
                  }}>
                    <h5 style={{
                      margin: '0',
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      color: '#2c5530',
                      fontFamily: 'var(--accent-font)'
                    }}>
                      What is the recovery time after a procedure? 
                    </h5>
                  </div>
                  <div className="faq-answer" style={{
                    padding: '1.5rem',
                    color: '#6c757d',
                    lineHeight: '1.6'
                  }}>
                    No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}



        {/* <!-- Page FAQs Catagery Start --> */}
                    <div className="page-faqs-catagery">
                        {/* <!-- FAQs section start --> */}
                        <div className="page-single-faqs page-faq-accordion" id="faq_1">
                            <div className="section-title">
                                <h2 className="text-anime-style-2" data-cursor="-opaque">Treatment <span>options</span></h2>
                            </div>
                            {/* <!-- FAQ Accordion Start --> */}
                            <div className="faq-accordion" id="accordion">
                                {/* <!-- FAQ Item Start --> */}
                                <div className="accordion-item wow fadeInUp">
                                    <h2 className="accordion-header" id="heading1">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" aria-expanded="true" aria-controls="collapse1">
                                            What dermatology treatments do you offer?
                                        </button>                                                                                                                                                                                                                                                                                                                                                            
                                    </h2>
                                    <div id="collapse1" className="accordion-collapse collapse" aria-labelledby="heading1" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- FAQ Item End --> */}

                                {/* <!-- FAQ Item Start --> */}
                                <div className="accordion-item wow fadeInUp" data-wow-delay="0.2s">
                                    <h2 className="accordion-header" id="heading2">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" aria-expanded="false" aria-controls="collapse2">
                                            How do I know which treatment is right for me?
                                        </button>
                                    </h2>
                                    <div id="collapse2" className="accordion-collapse collapse show" aria-labelledby="heading2" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- FAQ Item End --> */}

                                {/* <!-- FAQ Item Start --> */}
                                <div className="accordion-item wow fadeInUp" data-wow-delay="0.4s">
                                    <h2 className="accordion-header" id="heading3">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" aria-expanded="false" aria-controls="collapse3">
                                            Are the treatments safe for all skin types?
                                        </button>
                                    </h2>
                                    <div id="collapse3" className="accordion-collapse collapse" aria-labelledby="heading3" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- FAQ Item End --> */}

                                {/* <!-- FAQ Item Start --> */}
                                <div className="accordion-item wow fadeInUp" data-wow-delay="0.6s">
                                    <h2 className="accordion-header" id="heading4">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" aria-expanded="false" aria-controls="collapse4">
                                            How long does a typical treatment session take?
                                        </button>
                                    </h2>
                                    <div id="collapse4" className="accordion-collapse collapse" aria-labelledby="heading4" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- FAQ Item End --> */}

                                {/* <!-- FAQ Item Start --> */}
                                <div className="accordion-item wow fadeInUp" data-wow-delay="0.8s">
                                    <h2 className="accordion-header" id="heading5">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapse5" aria-expanded="false" aria-controls="collapse5">
                                            What is the recovery time after a procedure?
                                        </button>
                                    </h2>
                                    <div id="collapse5" className="accordion-collapse collapse" aria-labelledby="heading5" data-bs-parent="#accordion">
                                        <div className="accordion-body">
                                            <p>No prior experience is required. Our classes cater to all levels, from beginners to advanced practitioners. Instructors will guide you every step of the way.</p>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- FAQ Item End --> */}
                            </div>
                            {/* <!-- FAQ Accordion End --> */}
                        </div>
                    </div>
                        {/* <!-- FAQs section End --> */}















      {/* CTA Section */}
      {/* <section className="cta-section sec-pad" style={{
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
                  Ready to Start Your Plant-Based Journey?
                </h2>
                <p style={{
                  fontSize: '1.2rem',
                  marginBottom: '2rem',
                  opacity: '0.9'
                }}>
                  Join thousands of users who have transformed their wellness with PlantChat®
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
                    Get Started Free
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
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <Footer />
    </main>
  );
}
