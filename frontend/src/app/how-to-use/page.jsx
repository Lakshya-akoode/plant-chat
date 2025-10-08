'use client';

import { useEffect } from 'react';
import Header from '@/components/home/Header';
import Footer from '@/components/common/footer/Footer';
import GetNewsletter from '../../components/home/GetNewsletter';
import CTA from '../../components/home/CTA';
import FAQinner from '../../components/FAQinner';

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
        backgroundImage: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.3) 100%), url("/img/plant-science.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat',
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



      <GetNewsletter/>
    
      <div>
        <style jsx>{`
          .our-faqs .section-title h2 {
            text-align: center !important;
          }
          .our-faqs .section-title h3 {
            text-align: center !important;
          }
        `}</style>
        <FAQinner/>
      </div>


      <Footer />
    </main>
  );
}
