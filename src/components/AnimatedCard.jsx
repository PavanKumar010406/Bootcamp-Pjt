import React from 'react';

const AnimatedCard = ({ title, children, delay = 0, highlighted = false }) => {
  return (
    <div 
      className="glass-card reveal" 
      style={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        animationDelay: `${delay}s`,
        border: highlighted ? '1px solid rgba(0, 240, 255, 0.4)' : '1px solid var(--glass-border)',
        boxShadow: highlighted ? '0 0 20px rgba(0, 240, 255, 0.1)' : 'none',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {highlighted && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))'
        }}></div>
      )}
      <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: highlighted ? 'var(--accent-cyan)' : 'white' }}>
        {title}
      </h3>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {children}
      </div>
    </div>
  );
};

export default AnimatedCard;
