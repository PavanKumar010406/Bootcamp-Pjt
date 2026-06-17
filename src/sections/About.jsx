import React from 'react';
import { Terminal, Brain, Code, Database } from 'lucide-react';

const About = () => {
  const interests = [
    { icon: <Brain className="text-gradient" size={24} />, title: "Artificial Intelligence", desc: "Building models that learn and adapt." },
    { icon: <Code className="text-gradient" size={24} />, title: "Full Stack Dev", desc: "Crafting responsive user interfaces & APIs." },
    { icon: <Database className="text-gradient" size={24} />, title: "Machine Learning", desc: "Data analysis and predictive modeling." },
    { icon: <Terminal className="text-gradient" size={24} />, title: "Problem Solving", desc: "Algorithms and logic building." }
  ];

  return (
    <section id="about">
      <div className="container">
        <h2 className="section-heading reveal">
          About <span className="text-gradient">Me</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-center reveal">
          <div className="glass-card" style={{ padding: '3rem' }}>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Passionate Artificial Intelligence and Data Science student with strong interests in AI, Machine Learning, Full Stack Development, and Cloud Technologies. 
            </p>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
              Enthusiastic about building intelligent systems, scalable web applications, and solving real-world problems through technology and innovation.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {interests.map((item, index) => (
              <div key={index} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{
                  width: '48px', height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(0, 240, 255, 0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {item.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
