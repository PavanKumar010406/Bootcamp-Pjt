import React, { useState, useEffect } from 'react';
import { ArrowRight, Download, Mail, ChevronDown } from 'lucide-react';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "AI & MERN Stack Developer";
  
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div className="container">
        <div className="flex flex-col items-center justify-center text-center animate-fade-in-up">
          
          <div style={{ marginBottom: '2rem' }} className="animate-float">
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3px',
              boxShadow: '0 0 30px rgba(121, 40, 202, 0.4)'
            }}>
              <div style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                background: 'var(--bg-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" 
                  alt="Profile Avatar"
                  style={{ width: '90%', height: '90%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>

          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>
            Hi, I'm <span className="text-gradient">Pavan Kumar P</span>
          </h1>
          
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: 'var(--text-secondary)', marginBottom: '1.5rem', height: '3rem' }}>
            <span className="text-gradient-purple">{text}</span>
            <span className="cursor" style={{ animation: 'blink 1s infinite' }}>|</span>
          </h2>
          
          <p style={{ maxWidth: '600px', margin: '0 auto 3rem auto', fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
            Building intelligent AI-powered systems and scalable web applications.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <a href="#projects" className="btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#resume" className="btn-outline">
              Download Resume <Download size={18} />
            </a>
            <a href="#contact" className="btn-outline" style={{ borderColor: 'var(--glass-border)' }}>
              Contact Me <Mail size={18} />
            </a>
          </div>

        </div>

        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)' }} className="animate-float">
          <a href="#about" style={{ color: 'var(--text-secondary)' }}>
            <ChevronDown size={32} />
          </a>
        </div>
      </div>
      
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
