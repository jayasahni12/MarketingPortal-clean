import React from 'react';
import './Pages.css';
import { FiUsers, FiAward, FiTarget } from 'react-icons/fi';

const About = () => {
  return (
    <div className="page-container about-page">
      <div className="page-header">
        <h1>About Us</h1>
        <p>Empowering marketers with data-driven insights.</p>
      </div>
      
      <div className="about-content">
        <section className="mission-section">
          <h2>Our Mission</h2>
          <p>
            At AdVantage, we believe that effective marketing shouldn't be complicated. 
            Our mission is to provide a unified platform where teams can create, manage, and 
            track their campaigns with ease and precision.
          </p>
        </section>

        <section className="values-grid">
          <div className="value-card">
            <FiUsers className="value-icon"/>
            <h3>User-Centric</h3>
            <p>Built with the user experience at the core of every feature.</p>
          </div>
          <div className="value-card">
            <FiAward className="value-icon"/>
            <h3>Excellence</h3>
            <p>Striving for the highest quality in data accuracy and performance.</p>
          </div>
          <div className="value-card">
            <FiTarget className="value-icon"/>
            <h3>Impact</h3>
            <p>Helping you reach your target audience effectively.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
