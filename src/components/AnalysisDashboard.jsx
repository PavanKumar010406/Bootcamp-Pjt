import React from 'react';
import AnimatedCard from './AnimatedCard';

const AnalysisDashboard = ({ data }) => {
  if (!data) return null;

  return (
    <section id="results" className="container" style={{ paddingBottom: '8rem' }}>
      <div className="reveal active" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 className="section-heading">AI <span className="text-gradient">Analysis Results</span></h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto' }}>
          Based on the current market trends and your provided materials, here is your personalized career roadmap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ marginBottom: '4rem' }}>
        {data.careerPaths.map((path, index) => (
          <AnimatedCard 
            key={index} 
            title={path.title} 
            delay={index * 0.2}
            highlighted={index === 0}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Match Score</span>
              <span style={{ 
                background: index === 0 ? 'rgba(0, 240, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)', 
                color: index === 0 ? 'var(--accent-cyan)' : 'white',
                padding: '0.25rem 0.75rem', 
                borderRadius: '12px',
                fontWeight: 'bold'
              }}>
                {path.match}%
              </span>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', flex: 1, fontSize: '0.95rem', lineHeight: '1.6' }}>
              {path.description}
            </p>
            
            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Market Demand:</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--accent-blue)', fontWeight: '600' }}>{path.demand}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Avg Salary:</span>
                <span style={{ fontSize: '0.85rem', color: 'white', fontWeight: '500' }}>{path.salary}</span>
              </div>
            </div>
          </AnimatedCard>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatedCard title="Areas for Improvement" delay={0.6}>
          <ul style={{ listStylePosition: 'inside', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.improvements.map((item, index) => (
              <li key={index} style={{ paddingLeft: '0.5rem', borderLeft: '2px solid var(--accent-purple)' }}>
                {item}
              </li>
            ))}
          </ul>
        </AnimatedCard>

        <AnimatedCard title="Next Technologies to Learn" delay={0.8}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data.nextSteps.map((step, index) => (
              <div key={index} style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: '8px' }}>
                <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '0.25rem' }}>{step.tech}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{step.reason}</p>
              </div>
            ))}
          </div>
        </AnimatedCard>
      </div>
      
      <div className="reveal" style={{ textAlign: 'center', marginTop: '5rem', animationDelay: '1s' }}>
        <button className="btn-primary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Start New Analysis
        </button>
      </div>
    </section>
  );
};

export default AnalysisDashboard;
