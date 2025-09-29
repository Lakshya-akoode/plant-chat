"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

const SignIn = ({ onSwitchToRegister, onShowConsentModal }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // TODO: Implement actual signin API call
      console.log('Sign in data:', formData);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('Successfully signed in!');
      router.push('/dashboard'); // Redirect to dashboard after successful signin
      
    } catch (error) {
      console.error('Sign in error:', error);
      toast.error('Sign in failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-form">
      <div className="section-title">
        <h2>Welcome Back</h2>
        <p>Sign in to your account to continue</p>
      </div>

      <form onSubmit={handleSubmit} className="signup_form">
        <div className="row">
          <div className="col-12">
            <div className="form-group plant-mg-top-30">
              <div className="plant-forms__input">
                <label>Email Address</label>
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
            <div className="form-group plant-mg-top-20">
              <div className="plant-forms__button">
                <button 
                  className="btn-default" 
                  type="submit"
                  disabled={loading}
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
              </div>
              <p className="plant-forms__text plant-mg-top-10">
                Don't have a Plant Chat account?{' '}
                <button 
                  type="button" 
                  className="switch-link"
                  onClick={onSwitchToRegister}
                >
                  Create Account
                </button>
              </p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignIn;
