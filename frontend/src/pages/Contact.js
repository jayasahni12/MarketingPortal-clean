import React from 'react';
import './Pages.css';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/contacts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset form optionally, or keep it to show what was sent? 
        // Let's keep the submitted state view.
      } else {
        console.error('Failed to submit');
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
       console.error('Error submitting form:', error);
       alert('Server error. Please try again later.');
    }
  };

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  return (
    <div className="page-container contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Get in touch!</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <div className="info-item">
            <div className="icon-wrapper"><FiMail /></div>
            <div>
              <h3>Email</h3>
              {/* Removed mailto link, just text as requested */}
              <p>jayasahni402@gmail.com</p>
            </div>
          </div>
          <div className="info-item">
            <div className="icon-wrapper"><FiPhone /></div>
            <div>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="info-item">
            <div className="icon-wrapper"><FiMapPin /></div>
            <div>
              <h3>Office</h3>
              <p>123 Marketing Lane, Creative City, ST 90210</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
           {submitted ? (
             <div className="success-message">
               <div style={{fontSize: '3rem', marginBottom: '20px'}}>✅</div>
               <h3>Message Sent!</h3>
               <p>We've received your message and will get back to you shortly at jayasahni402@gmail.com.</p>
               <button className="btn btn-outline-white" onClick={() => setSubmitted(false)} style={{marginTop: '20px'}}>Send Another</button>
             </div>
           ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                    type="email" 
                    name="email"
                    placeholder="your@email.com" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea 
                    name="message"
                    placeholder="How can we help?" 
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
           )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
