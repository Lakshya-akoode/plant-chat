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
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="main-header">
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
              <button type="button" className="btn-close" onClick={closeMenu}>
                  <i className="fa-solid fa-times"></i>
              </button>
              <div className="nav-menu-wrapper">
                <ul className="navbar-nav mr-auto" id="menu">
                  <li className="nav-item"><a className="nav-link" href="/" onClick={closeMenu}>Home</a></li> 
                  <li className="nav-item"><a className="nav-link" href="/how-to-use" onClick={closeMenu}>How to Use</a></li>       
                  <li className="nav-item"><a className="nav-link" href="/about" onClick={closeMenu}>About</a></li>
                  
                  <li className="nav-item"><a className="nav-link" href="/research-mission" onClick={closeMenu}>Research Mission</a></li>
                  <li className="nav-item"><a className="nav-link" href="/blog" onClick={closeMenu}>PC News Blog</a></li>
                  <li className="nav-item"><a className="nav-link" href="/advanced-education" onClick={closeMenu}>Advanced Education</a></li>
                 
                  <li className="nav-item"><a className="nav-link" href="/contact-us" onClick={closeMenu}>Contact</a></li>         
                </ul>
              </div>
              
              {/* Header Contact Btn Start */}
              <div className="header-contact-btn">
                <a href="/signup" className="btn-default" onClick={closeMenu}>Sign In / Create Account</a>
              </div>
              {/* Header Contact Btn End */}
            </div>
            {/* Main Menu End */}
            <button
          className={`menubars navbar-toggler ${isMenuOpen ? 'active' : ''}`}
          type="button"
          onClick={toggleMenu}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
        <div className={`responsive-menu ${isMenuOpen ? 'active' : ''}`}></div>
      </div>
    </header>
  );
}
