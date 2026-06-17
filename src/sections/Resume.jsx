import React from 'react';
import { Download, Eye, GraduationCap, Calendar } from 'lucide-react';

const RESUME_PATH = '/Pavan_Resume.pdf';

const Resume = () => {
  const education = [
    {
      degree: "B.Tech in Artificial Intelligence & Data Science",
      institution: "Anna University, Sri Eshwar College of Engineering, Coimbatore, Tamil Nadu",
      year: "2024 - 2028",
      desc: "Specializing in AI, Machine Learning, and Web Technologies."
    },
    {
      degree: "Higher Secondary Education",
      institution: "Bharathi Matriculation Higher Secondary School, Coimbatore, Tamil Nadu",
      year: "2022 - 2024",
      desc: "Focused on Computer Science and Mathematics."
    }
  ];

  return (
    <section id="resume" style={{ background: 'rgba(5, 5, 5, 0.5)' }}>
      <div className="container">
        <h2 className="section-heading reveal">
          My <span className="text-gradient">Journey</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 reveal" style={{ alignItems: 'flex-start' }}>

          {/* Education Timeline */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
              <GraduationCap size={32} color="var(--accent-purple)" />
              <h3 style={{ fontSize: '1.75rem' }}>Education</h3>
            </div>

            <div style={{ position: 'relative', paddingLeft: '2rem' }} className="timeline">
              {education.map((item, idx) => (
                <div key={idx} style={{ marginBottom: '2.5rem', position: 'relative' }} className="timeline-item">
                  <div style={{
                    position: 'absolute', left: '-2.4rem', top: '0',
                    width: '16px', height: '16px', borderRadius: '50%',
                    background: 'var(--accent-purple)',
                    border: '3px solid var(--bg-color)',
                    boxShadow: '0 0 10px var(--accent-purple)'
                  }}></div>

                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{item.degree}</h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    <Calendar size={14} /> {item.year}
                  </div>
                  <p style={{ color: 'var(--text-secondary)' }}>{item.institution}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.5rem' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Resume Download Card */}
          <div className="glass-card resume-cta-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4rem 2rem', textAlign: 'center' }}>

            {/* Animated icon */}
            <div className="resume-icon-wrap">
              <div className="resume-icon-ring"></div>
              <Download size={40} color="var(--accent-cyan)" />
            </div>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', marginTop: '1.5rem' }}>
              Looking for a detailed breakdown?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', maxWidth: '300px', lineHeight: '1.7' }}>
              Download or view my complete resume to learn more about my skills, projects, and experiences.
            </p>

            {/* Buttons row */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {/* Download button */}
              <a
                href={RESUME_PATH}
                download="Pavan_Resume.pdf"
                className="btn-primary resume-btn"
                style={{ padding: '0.875rem 1.75rem', fontSize: '1rem' }}
              >
                <Download size={18} />
                Download Resume
              </a>

              {/* View button */}
              <a
                href={RESUME_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline resume-btn"
                style={{ padding: '0.875rem 1.75rem', fontSize: '1rem' }}
              >
                <Eye size={18} />
                View Resume
              </a>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .timeline::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent-purple), transparent);
        }

        /* Resume icon pulse ring */
        .resume-icon-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 90px;
          height: 90px;
          border-radius: 50%;
          background: rgba(0,240,255,0.08);
          border: 1px solid rgba(0,240,255,0.2);
        }
        .resume-icon-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid rgba(0,240,255,0.25);
          animation: resumeRingPulse 2.5s ease-in-out infinite;
        }
        @keyframes resumeRingPulse {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.1); opacity: 1; }
        }

        /* Shimmer on download button */
        .resume-btn {
          position: relative;
          overflow: hidden;
        }
        .resume-btn::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
          transform: skewX(-20deg);
          transition: left 0.6s ease;
        }
        .resume-btn:hover::after {
          left: 160%;
        }

        /* Hover lift for the card */
        .resume-cta-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .resume-cta-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(121,40,202,0.15);
          border-color: rgba(121,40,202,0.3);
        }
      `}</style>
    </section>
  );
};

export default Resume;
