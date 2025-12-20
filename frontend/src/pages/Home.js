import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiLayout, FiTarget, FiUsers, FiBarChart2, FiGithub, FiTwitter, FiLinkedin, FiMenu, FiX, FiMail } from 'react-icons/fi';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <div className="home-container">
      {/* 1. NAVBAR */}
      <nav className={`home-navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-logo">
          <div className="logo-icon"><FiBarChart2 /></div>
          <span>AdVantage</span>
        </div>
        
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollToSection('features')} className="nav-link">Features</button>
          <button onClick={() => scrollToSection('how-it-works')} className="nav-link">How it Works</button>
          <div className="mobile-auth-buttons">
            <Link to="/login" className="btn btn-primary-nav">Login</Link>
            <Link to="/register" className="btn btn-primary-nav">Get Started</Link>
          </div>
        </div>

        <div className="desktop-auth-buttons">
          <Link to="/login" className="btn btn-primary-nav">Login</Link>
          <Link to="/register" className="btn btn-primary-nav">Get Started</Link>
        </div>

        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-content">
            <h1>Smart Marketing Campaign Management</h1>
            <p>Create, track and manage your digital ads from one place. Experience the future of marketing campaign management today.</p>
            <div className="hero-buttons">
              <Link to="/register" className="btn btn-primary get-started-btn">Get Started</Link>
              <Link to="/login" className="btn btn-primary get-started-btn">Login</Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Campaigns</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">5k+</span>
                <span className="stat-label">Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">Satisfaction</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Why Choose AdVantage?</h2>
          <p>Everything you need to run successful campaigns.</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><FiLayout /></div>
            <h3>Campaign Creation</h3>
            <p>Easily create visual campaigns with targeted delivery.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiTarget /></div>
            <h3>Ad Management</h3>
            <p>Full control over your active, paused, and expired ads.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiUsers /></div>
            <h3>Role-Based Access</h3>
            <p>Secure login for both Administrators and Users.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><FiBarChart2 /></div>
            <h3>Geo-wise Analytics</h3>
            <p>Track impressions and clicks by location in real-time.</p>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="section-header">
          <h2>How It Works</h2>
        </div>
        <div className="steps-container">
          <div className="step-item">
            <div className="step-number">1</div>
            <h3>Register / Login</h3>
            <p>Create your account in seconds.</p>
          </div>
          <div className="step-connector"></div>
          <div className="step-item">
            <div className="step-number">2</div>
            <h3>Create Campaign</h3>
            <p>Set up your ad visuals and target.</p>
          </div>
          <div className="step-connector"></div>
          <div className="step-item">
            <div className="step-number">3</div>
            <h3>Track Performance</h3>
            <p>Monitor global and location-based insights.</p>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="cta-section">
        <h2>Start managing your marketing campaigns today</h2>
      </section>

      {/* 7. FOOTER */}
      <footer className="home-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo-icon"><FiBarChart2 /></div>
            <h3>AdVantage</h3>
            <p>Empowering brands to reach their audience.</p>
          </div>
          <div className="footer-links">
            <h4>Product</h4>
            <button onClick={() => scrollToSection('features')}>Features</button>
            <button onClick={() => scrollToSection('how-it-works')}>How it Works</button>
          </div>
          <div className="footer-links">
            <h4>Company</h4>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-social">
            <h4>Connect</h4>
            <div className="social-icons">
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer"><FiGithub /></a>
              <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer"><FiLinkedin /></a>
              <Link to="/contact"><FiMail /></Link> 
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AdVantage. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
