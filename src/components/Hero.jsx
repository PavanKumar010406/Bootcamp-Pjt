import React from 'react';

const Hero = () => {
  return (
    <section className="hero" style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
      <div className="animate-fade-in-up">
        <h1 className="section-heading" style={{ fontSize: '4rem', marginBottom: '1rem' }}>
          AI <span className="text-gradient">Career Mentor</span>
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 2rem auto', lineHeight: '1.8' }}>
          Elevate your professional trajectory. Upload your resume and portfolio, and let our advanced AI analyze current market trends to recommend your optimal career path and skills to master next.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <a href="#upload" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Get Started
          </a>
          <a href="#how-it-works" className="btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            How it works
          </a>
        </div>
      </div>
      
      {/* Decorative floating elements */}
      <div className="animate-float" style={{ position: 'absolute', top: '20%', left: '10%', width: '100px', height: '100px', background: 'radial-gradient(circle, rgba(0,240,255,0.1) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(20px)' }}></div>
      <div className="animate-float" style={{ position: 'absolute', bottom: '20%', right: '10%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(121,40,202,0.1) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(30px)', animationDelay: '1s' }}></div>
    </section>
  );
};

export default Hero;
