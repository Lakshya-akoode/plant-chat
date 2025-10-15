"use client";

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import PhoneSignup from '../../components/phone-signup/PhoneSignup';
import SigninHeader from '../../components/common/formheader/Header';
import Footer from '../../components/common/footer/Footer';
import './PhoneSignupPage.css';

export default function PhoneSignupPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // Get email from URL parameters (passed from email OTP verification)
  // const email = searchParams.get('email') || '';
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
    const email =userData.email

  const handlePhoneVerification = async (phoneNumber) => {
    setLoading(true);
    try {
      console.log('Verifying phone:', phoneNumber, 'for email:', email);
      
      // Redirect to phone OTP verification page on success
      router.push(`/phone-otp?email=${encodeURIComponent(email)}&phone=${encodeURIComponent(phoneNumber)}`);
    } catch (error) {
      console.error('Phone verification failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const handleBackToEmailOTP = () => {
    router.push(`/email-otp?email=${encodeURIComponent(email)}`);
  };

  const handleSkipPhone = () => {
    // Skip phone verification and go to master profile questionnaire
    router.push('/master-profile-questionnaire');
  };

  useEffect(() => {
    const userData = localStorage.getItem('user');
      if (!userData) {
        router.push('/signin');
        return;
      }
  }, [router]);

  return (
    <>
      {/* Header Start */}
      <SigninHeader />
      {/* Header End */}

      {/* Phone Signup Section Start */}
      <div className="body_wrapper frm-vh-md-100">
        <div className="plant_body plant_signup_fullwidth plant_signup_fullwidth_two d-flex">
          {/* Left Side - Image */}
          <div 
            className="plant_left_fullwidth plant_left_top_logo frm-vh-md-100 d-flex align-items-center justify-content-center"
            style={{ backgroundColor: '#d6d6d6' }}
          >
            <img 
              className="img-fluid" 
              src="/img/sign-up/plant-test.webp" 
              alt="Plant Chat Phone Verification" 
            />
          </div>
          
          {/* Right Side - Form */}
          <div className="plant_right_fullwidth d-flex align-items-center justify-content-center">
            <div className="form_tab_two">
              <div className="plant_box">
                <PhoneSignup 
                  email={email}
                  onVerify={handlePhoneVerification}
                  onBack={handleBackToEmailOTP}
                  onSkip={handleSkipPhone}
                  loading={loading}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Phone Signup Section End */}

      {/* Footer Main Start */}
      <Footer />
      {/* Footer Main End */}
    </>
  );
}
