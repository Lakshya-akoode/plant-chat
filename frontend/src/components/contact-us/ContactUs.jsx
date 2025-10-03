'use client';

import { useState } from 'react';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // You can add API call here
  };

  return (
    <section className="contact-us-section" style={{ 
      background: 'white',
      padding: '0',
      minHeight: '100vh'
    }}>
      {/* Hero Section with Background Image */}
      <div style={{
        backgroundImage: 'url(/img/empowering-balance.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '90vh',
        minHeight: '500px',
        position: 'relative'
      }}>
        {/* Overlay for better text visibility */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div className="text-center text-white px-3">
            <h1 style={{
              fontSize: 'clamp(2.5rem, 8vw, 4rem)',
              fontWeight: 'bold',
              marginBottom: '20px',
              letterSpacing: '2px',
              textShadow: '2px 2px 4px rgba(248, 247, 247, 0.7)'
            }}>
              CONTACT US
            </h1>
            {/* <p style={{
              fontSize: 'clamp(1rem, 4vw, 1.3rem)',
              maxWidth: '700px',
              margin: '0 auto',
              lineHeight: '1.6',
              textShadow: '1px 1px 2px rgba(0,0,0,0.7)'
            }}>
              If you have any questions, please feel free to get in touch with us via phone, text, email, the form below, or even on social media!
            </p> */}
          </div>
        </div>
      </div>
      
      {/* Contact Form Section - Positioned to overlap with background */}
      <div style={{
        position: 'relative',
        marginTop: '-100px',
        zIndex: 10
      }}>
        <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-11 col-12">
            {/* Main Contact Card */}
            <div className="contact-card" style={{
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              borderRadius: '15px',
              boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
              padding: 'clamp(30px, 8vw, 60px)',
              margin: '20px 10px',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.3)'
            }}>
              
              {/* Main Content - Two Columns */}
              <div className="row">
                {/* Left Column - Contact Form */}
                <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
                  <div className="contact-form-section">
                    <h2 style={{
                      fontSize: 'clamp(1.4rem, 5vw, 1.8rem)',
                      fontWeight: 'bold',
                      color: '#333',
                      marginBottom: '30px',
                      letterSpacing: '1px'
                    }}>
                      GET IN TOUCH
                    </h2>
                    
                    <form onSubmit={handleSubmit}>
                      {/* Name and Phone Row */}
                      <div className="row">
                        <div className="col-md-6 col-12 mb-3">
                          <label style={{
                            display: 'block',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            color: '#333',
                            marginBottom: '8px',
                            letterSpacing: '0.5px'
                          }}>
                            NAME
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="Enter your name*"
                            required
                            style={{
                              width: '100%',
                              padding: '12px 15px',
                              border: '2px solid #e0e0e0',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'border-color 0.3s ease',
                              outline: 'none'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#007bff'}
                            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                          />
                        </div>
                        <div className="col-md-6 col-12 mb-3">
                          <label style={{
                            display: 'block',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            color: '#333',
                            marginBottom: '8px',
                            letterSpacing: '0.5px'
                          }}>
                            PHONE NUMBER
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            placeholder="Enter your phone number*"
                            required
                            style={{
                              width: '100%',
                              padding: '12px 15px',
                              border: '2px solid #e0e0e0',
                              borderRadius: '8px',
                              fontSize: '1rem',
                              transition: 'border-color 0.3s ease',
                              outline: 'none'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#007bff'}
                            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                          />
                        </div>
                      </div>

                      {/* Email Row */}
                      <div className="mb-3">
                        <label style={{
                          display: 'block',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#333',
                          marginBottom: '8px',
                          letterSpacing: '0.5px'
                        }}>
                          EMAIL
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email*"
                          required
                          style={{
                            width: '100%',
                            padding: '12px 15px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            transition: 'border-color 0.3s ease',
                            outline: 'none'
                          }}
                          onFocus={(e) => e.target.style.borderColor = '#007bff'}
                          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                        />
                      </div>

                      {/* Message Row */}
                      <div className="mb-4">
                        <label style={{
                          display: 'block',
                          fontSize: '0.9rem',
                          fontWeight: '600',
                          color: '#333',
                          marginBottom: '8px',
                          letterSpacing: '0.5px'
                        }}>
                          YOUR MESSAGE
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Enter your message"
                          rows="5"
                          style={{
                            width: '100%',
                            padding: '12px 15px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            fontSize: '1rem',
                            transition: 'border-color 0.3s ease',
                            outline: 'none',
                            resize: 'vertical'
                          }}
                          onFocus={(e) => e.target.style.borderColor = '#007bff'}
                          onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                        />
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        style={{
                          backgroundColor: '#28a745',
                          color: 'white',
                          border: 'none',
                          padding: '15px 40px',
                          borderRadius: '8px',
                          fontSize: '1rem',
                          fontWeight: '600',
                          letterSpacing: '1px',
                          cursor: 'pointer',
                          transition: 'background-color 0.3s ease',
                          textTransform: 'uppercase'
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#000000'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#28a745'}
                      >
                        SEND MESSAGE
                      </button>
                    </form>
                  </div>
                </div>

                {/* Right Column - Contact Information */}
                <div className="col-lg-6 col-md-12">
                  <div className="contact-info-section" style={{ paddingLeft: 'clamp(0px, 5vw, 40px)', paddingTop: 'clamp(0px, 5vw, 0px)' }}>
                    
                    {/* Contact Information */}
                    <div className="mb-5">
                      <h2 style={{
                        fontSize: 'clamp(1.4rem, 5vw, 1.8rem)',
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: '30px',
                        letterSpacing: '1px'
                      }}>
                        CONTACT INFORMATION
                      </h2>
                      
                      <div className="contact-item mb-4">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '15px'
                          }}>
                            <i className="fa fa-phone" style={{ color: '#007bff', fontSize: '16px' }}></i>
                          </div>
                          <div>
                            <div style={{ fontWeight: '600', color: '#333', fontSize: '0.9rem', letterSpacing: '0.5px' }}>PHONE</div>
                            <div style={{ color: '#666', fontSize: '1rem' }}>773-365-1240</div>
                          </div>
                        </div>
                      </div>

                      <div className="contact-item mb-4">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '15px'
                          }}>
                            <i className="fa fa-map-marker-alt" style={{ color: '#007bff', fontSize: '16px' }}></i>
                          </div>
                          <div>
                            <div style={{ fontWeight: '600', color: '#333', fontSize: '0.9rem', letterSpacing: '0.5px' }}>ADDRESS</div>
                            <div style={{ color: '#666', fontSize: '1rem' }}>1425 N McLean Blvd. Elgin, IL</div>
                          </div>
                        </div>
                      </div>

                      <div className="contact-item mb-4">
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
                          <div style={{
                            width: '40px',
                            height: '40px',
                            backgroundColor: '#f8f9fa',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '15px'
                          }}>
                            <i className="fa fa-envelope" style={{ color: '#007bff', fontSize: '16px' }}></i>
                          </div>
                          <div>
                            <div style={{ fontWeight: '600', color: '#333', fontSize: '0.9rem', letterSpacing: '0.5px' }}>EMAIL</div>
                            <div style={{ color: '#666', fontSize: '1rem' }}>office@steponetrans.com</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Business Hours */}
                    <div>
                      <h2 style={{
                        fontSize: 'clamp(1.4rem, 5vw, 1.8rem)',
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: '30px',
                        letterSpacing: '1px'
                      }}>
                        BUSINESS HOURS
                      </h2>
                      
                      <div className="business-hours">
                        <div style={{ marginBottom: '15px' }}>
                          <div style={{ fontWeight: '600', color: '#333', fontSize: '1rem' }}>MONDAY-FRIDAY</div>
                          <div style={{ color: '#666', fontSize: '1rem' }}>9:00 am - 8:00 pm</div>
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                          <div style={{ fontWeight: '600', color: '#333', fontSize: '1rem' }}>SATURDAY</div>
                          <div style={{ color: '#666', fontSize: '1rem' }}>9:00 am - 6:00 pm</div>
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                          <div style={{ fontWeight: '600', color: '#333', fontSize: '1rem' }}>SUNDAY</div>
                          <div style={{ color: '#666', fontSize: '1rem' }}>9:00 am - 5:00 pm</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="map-section mt-5">
                <div style={{
                  width: '100%',
                  height: 'clamp(250px, 50vw, 400px)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.5!2d-88.3!3d42.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880f0!2s1425%20N%20McLean%20Blvd%2C%20Elgin%2C%20IL!5e0!3m2!1sen!2sus!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Contact Location Map"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
      
      {/* White Background Section */}
      {/* <div style={{
        background: 'white',
        padding: '100px 0 80px 0',
        minHeight: '40vh'
      }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h2 style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: '#333',
                marginBottom: '30px'
              }}>
                We're Here to Help
              </h2>
              <p style={{
                fontSize: '1.2rem',
                color: '#666',
                lineHeight: '1.8',
                marginBottom: '40px'
              }}>
                Our team is ready to assist you with any questions or concerns. 
                Reach out to us through any of the contact methods above, and we'll get back to you as soon as possible.
              </p>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
