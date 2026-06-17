import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python", "Java"]
    },
    {
      title: "Core Concepts",
      skills: ["Data Structures & Algorithms", "OOPs"]
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "AI & ML",
      skills: ["OpenCV", "TensorFlow", "YOLO"]
    },
    {
      title: "Tools",
      skills: ["GitHub", "VS Code", "Google Colab", "Canva", "PowerPoint", "Excel"]
    }
  ];

  return (
    <section id="skills" style={{ background: 'rgba(5, 5, 5, 0.5)' }}>
      <div className="container">
        <h2 className="section-heading reveal">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="glass-card skill-card">
              <h3 style={{ 
                fontSize: '1.25rem', 
                marginBottom: '1.5rem',
                paddingBottom: '0.5rem',
                borderBottom: '1px solid var(--glass-border)',
                color: 'var(--accent-cyan)'
              }}>
                {category.title}
              </h3>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {category.skills.map((skill, sIdx) => (
                  <span 
                    key={sIdx}
                    style={{
                      padding: '0.5rem 1rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      transition: 'all 0.3s ease',
                      cursor: 'default'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(0, 240, 255, 0.1)';
                      e.target.style.borderColor = 'var(--accent-cyan)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        .skill-card:hover h3 {
          color: var(--text-primary);
          text-shadow: 0 0 10px rgba(0, 240, 255, 0.5);
        }
      `}</style>
    </section>
  );
};

export default Skills;
