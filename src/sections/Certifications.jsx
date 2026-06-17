import React from 'react';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    { name: "Java Programming Basics", issuer: "Oracle Java Foundations - Oracle MyLearn", year: "2025" },
    { name: "Java Programming", issuer: "Sololearn", year: "2025" },
    { name: "Mastering Data Structures and Algorithms Using C and C++", issuer: "Udemy", year: "2025" },
    { name: "Python Machine Learning", issuer: "Udemy", year: "2025" },
    { name: "C Programming", issuer: "Sololearn", year: "2024" }
  ];

  return (
    <section id="certifications" style={{ background: 'rgba(5, 5, 5, 0.5)' }}>
      <div className="container">
        <h2 className="section-heading reveal">
          Licenses & <span className="text-gradient">Certifications</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 reveal" style={{ maxWidth: '900px', margin: '0 auto' }}>
          {certifications.map((cert, idx) => (
            <div key={idx} className="glass-card" style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', padding: '1.5rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, rgba(0, 112, 243, 0.2), rgba(121, 40, 202, 0.2))',
                padding: '0.75rem',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Award color="var(--accent-blue)" size={24} />
              </div>
              
              <div>
                <h3 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{cert.name}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                  {cert.issuer}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--accent-cyan)' }}>
                  <CheckCircle size={14} /> Issued {cert.year}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
