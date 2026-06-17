import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact">
      <div className="container">
        <h2 className="section-heading reveal">
          Get In <span className="text-gradient">Touch</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 reveal">
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Let's talk about everything!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '1rem' }}>
              Feel free to reach out for collaborations, project inquiries, or just to say hi. I'm always open to discussing new opportunities.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(0, 112, 243, 0.1)', borderRadius: '12px' }}>
                  <Mail color="var(--accent-blue)" size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Email</h4>
                  <a href="mailto:pavankumarpk4622@gmail.com" style={{ fontSize: '1.125rem', fontWeight: '500' }}>pavankumarpk4622@gmail.com</a>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(121, 40, 202, 0.1)', borderRadius: '12px' }}>
                  <MapPin color="var(--accent-purple)" size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Location</h4>
                  <span style={{ fontSize: '1.125rem', fontWeight: '500' }}>Coimbatore, Tamil Nadu, India</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="glass-card">
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="name" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="email" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label htmlFor="message" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Message</label>
                <textarea 
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  required
                  className="form-input"
                  placeholder="Hello! I would like to talk about..."
                  rows="4"
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
          
        </div>
      </div>
      
      <style>{`
        .form-input {
          width: 100%;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          padding: 1rem;
          border-radius: 8px;
          font-family: inherit;
          transition: all 0.3s ease;
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--accent-cyan);
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.1);
        }
        
        .form-input::placeholder {
          color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </section>
  );
};

export default Contact;
