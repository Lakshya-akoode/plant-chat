"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const AccountCreation = ({ onSwitchToSignIn, onShowConsentModal }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const validateForm = () => {
    console.log('Validating form data:', formData);
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }
    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return false;
    }
    
    console.log('Form validation passed');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted!');
    
    if (!validateForm()) {
      console.log('Form validation failed');
      return;
    }

    console.log('Form validation passed, starting account creation...');
    setLoading(true);

    try {
      // TODO: Implement actual account creation API call
      console.log('Account creation data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Show consent modal instead of directly creating account
      console.log('Calling onShowConsentModal...');
      onShowConsentModal();
      
    } catch (error) {
      console.error('Account creation error:', error);
      toast.error('Account creation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-creation-form">
      <div className="section-title">
        <h2>Create Your Account</h2>
      </div>

      <form onSubmit={handleSubmit} className="signup_form">
        <div className="row">
          <div className="col-12">
            <div className="form-group plant-mg-top-30">
              <div className="plant-forms__input">
                <label>Name</label>
                <input 
                  type="text" 
                  name="name" 
                  className="form-control" 
                  placeholder="Enter your name" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>
          </div>
          
          <div className="col-12">
            <div className="form-group">
              <div className="plant-forms__input">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email" 
                  className="form-control" 
                  placeholder="Enter your email address" 
                  value={formData.email}
                  onChange={handleInputChange}
                  required 
                />
              </div>
            </div>
          </div>
          
          <div className="col-12">
            <div className="form-group">
              <div className="plant-forms__input">
                <label>Password</label>
                <div className="form-group__label">
                  <input 
                    placeholder="Enter your password" 
                    className="form-control" 
                    type={showPassword ? "text" : "password"} 
                    name="password" 
                    maxLength="8" 
                    value={formData.password}
                    onChange={handleInputChange}
                    required 
                  />
                  <span className="plant-forms__icon plant-forms__toggle" onClick={togglePasswordVisibility}>
                    <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-12">
            <div className="form-group">
              <div className="plant-forms__input">
                <label>Confirm Password</label>
                <div className="form-group__label">
                  <input 
                    placeholder="Confirm your password" 
                    className="form-control" 
                    type={showConfirmPassword ? "text" : "password"} 
                    name="confirmPassword" 
                    maxLength="8" 
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    required 
                  />
                  <span className="plant-forms__icon plant-forms__toggle" onClick={toggleConfirmPasswordVisibility}>
                    <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-12">
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button 
                  className="btn-default" 
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    // console.log('Test button clicked - manually triggering modal');
                    onShowConsentModal();
                  }}
                >
                  {loading ? 'Processing...' : 'Continue'}
                </button>
                
                {/* Test button to manually trigger modal */}
               
              </div>
              <p className="plant-forms__text plant-mg-top-10">
                Already have a Plant Chat account?{' '}
                <button 
                  type="button" 
                  className="switch-link"
                  onClick={onSwitchToSignIn}
                >
                  Sign in now!
                </button>
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AccountCreation;
