import React from 'react';
import { Trophy, Star, Code2, Target } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      icon: <Trophy size={32} color="#ffd700" />,
      title: "1st Prize - Freshathon 2k25",
      desc: "Secured 1st Prize in Freshathon 2025 (Project Expo 3.0)"
    },
    {
      icon: <Star size={32} color="#c0c0c0" />,
      title: "2nd Prize - Createathon",
      desc: "Secured 2nd Prize in Createathon 2025 (Web Hackathon)"
    },
    {
      icon: <Target size={32} color="var(--accent-cyan)" />,
      title: "Skillrack",
      desc: "Solved 500+ Problems"
    },
    {
      icon: <Code2 size={32} color="#ffa116" />,
      title: "LeetCode",
      desc: "Solved 50+ Problems"
    }
  ];

  return (
    <section id="achievements">
      <div className="container">
        <h2 className="section-heading reveal">
          Awards & <span className="text-gradient">Achievements</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 reveal">
          {achievements.map((item, idx) => (
            <div key={idx} className="glass-card achievement-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{
                width: '80px', height: '80px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.03)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: 'inset 0 0 20px rgba(255, 255, 255, 0.05)',
                transition: 'all 0.3s ease'
              }} className="icon-container">
                {item.icon}
              </div>
              
              <h3 style={{ fontSize: '1.25rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .achievement-card:hover .icon-container {
          transform: scale(1.1) rotate(5deg);
          box-shadow: 0 0 20px rgba(0, 240, 255, 0.2);
          background: rgba(0, 240, 255, 0.05);
        }
      `}</style>
    </section>
  );
};

export default Achievements;
