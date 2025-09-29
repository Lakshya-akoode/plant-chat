'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="dark-header main-header">
      <div className="header-sticky">
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            {/* Logo Start */}
            <a className="navbar-brand" href="javascript:void(0)">
              <img src="/img/plant-chat-logo-transparent.svg" alt="Logo" className="img-fluid" />
            </a>
            {/* Logo End */}

            {/* Main Menu Start */}
            <div className={`navbar-collapse main-menu ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">Home</a></li> 
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">How to Use</a></li>       
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">About</a></li>
                  
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">Research Mission</a></li>
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">PC News Blog</a></li>
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">Advanced Education</a></li>
                 
                  <li className="nav-item"><a className="nav-link" href="javascript:void(0)">Contact</a></li>         
                </ul>
              </div>
              
              {/* Header Contact Btn Start */}
              <div className="header-contact-btn">
                <a href="book-appointment.html" className="btn-default">Sign In / Create Account</a>
              </div>
              {/* Header Contact Btn End */}
            </div>
            {/* Main Menu End */}
            <button 
              className="navbar-toggler navbar-toggle" 
              type="button" 
              onClick={toggleMenu}
              aria-controls="navbarNav" 
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
          </div>
        </nav>
        <div className={`responsive-menu ${isMenuOpen ? 'active' : ''}`}></div>
      </div>
    </header>
  );
}
