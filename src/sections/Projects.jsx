import React from 'react';
import { ExternalLink, FolderOpen } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const projects = [
  {
    title: "Exam Cheating Detection System",
    year: "2025",
    desc: "An AI-powered online exam proctoring system that ensures fairness and integrity in remote examinations. It continuously monitors candidates using computer vision to analyse eye gaze, mouth movements, and head pose. Uses YOLO-based object detection for prohibited items.",
    tech: ["Python", "OpenCV", "YOLO", "TensorFlow", "Flask/Node.js", "React.js"],
    github: "https://github.com/RahulR1826/ProctorAI",
    demo: null
  },
  {
    title: "Campus Food Ordering System",
    year: "2026",
    desc: "A responsive web-based food ordering platform developed for campus students to browse menus and place food orders online conveniently. Includes cart functionality and responsive UI for mobile and desktop devices, improving efficiency.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
    github: "https://github.com/PavanKumar010406/FSD_project",
    demo: null
  },
  {
    title: "AI-Driven Public Health Chatbot",
    year: "2026",
    desc: "A prototype AI chatbot that provides basic public health information and answers common health-related queries using a simple interactive chat interface. Demonstrates how AI can assist users with quick health guidance.",
    tech: ["HTML5", "CSS3", "JavaScript", "AI API"],
    github: null,
    demo: null
  }
];

const Projects = () => {
  return (
    <section id="projects">
      <div className="container">
        <h2 className="section-heading reveal">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 reveal">
          {projects.map((project, idx) => (
            <div key={idx} className="glass-card project-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

              {/* Top row: folder icon + action links */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <FolderOpen size={40} color="var(--accent-cyan)" />
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-btn"
                      title="GitHub Repository"
                    >
                      <GithubIcon size={20} />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-btn"
                      title="Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
              <span style={{ fontSize: '0.875rem', color: 'var(--accent-purple)', marginBottom: '1rem', display: 'inline-block' }}>{project.year}</span>

              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', flex: 1 }}>
                {project.desc}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-tag">{t}</span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-github"
                  >
                    <GithubIcon size={16} />
                    GitHub
                  </a>
                ) : (
                  <span className="project-btn project-btn-disabled">
                    <GithubIcon size={16} />
                    Private Repo
                  </span>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-btn project-btn-demo"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>
      </div>

      <style>{`
        .project-icon-btn {
          color: var(--text-secondary);
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255,255,255,0.04);
          border: 1px solid var(--glass-border);
        }
        .project-icon-btn:hover {
          color: var(--accent-cyan);
          border-color: var(--accent-cyan);
          background: rgba(0,240,255,0.08);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0,240,255,0.2);
        }
        .tech-tag {
          font-size: 0.7rem;
          font-family: monospace;
          color: var(--accent-cyan);
          background: rgba(0,240,255,0.08);
          border: 1px solid rgba(0,240,255,0.15);
          border-radius: 4px;
          padding: 0.2rem 0.5rem;
          letter-spacing: 0.03em;
        }
        .project-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 600;
          transition: all 0.3s ease;
          border: 1px solid transparent;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }
        .project-btn-github {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.15);
          color: var(--text-primary);
        }
        .project-btn-github:hover {
          background: rgba(255,255,255,0.13);
          border-color: var(--accent-cyan);
          color: var(--accent-cyan);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(0,240,255,0.15);
        }
        .project-btn-demo {
          background: linear-gradient(45deg, rgba(0,112,243,0.3), rgba(0,240,255,0.3));
          border-color: rgba(0,240,255,0.3);
          color: var(--accent-cyan);
        }
        .project-btn-demo:hover {
          background: linear-gradient(45deg, rgba(0,112,243,0.5), rgba(0,240,255,0.5));
          border-color: var(--accent-cyan);
          transform: translateY(-2px);
          box-shadow: 0 4px 14px rgba(0,240,255,0.25);
        }
        .project-btn-disabled {
          background: rgba(255,255,255,0.03);
          border-color: rgba(255,255,255,0.08);
          color: var(--text-secondary);
          cursor: default;
          font-size: 0.8rem;
          font-weight: 600;
        }
      `}</style>
    </section>
  );
};

export default Projects;
