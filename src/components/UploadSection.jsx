import React, { useState } from 'react';

const UploadSection = ({ onAnalyze, isAnalyzing }) => {
  const [file, setFile] = useState(null);
  const [portfolio, setPortfolio] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (file || portfolio) {
      onAnalyze(file, portfolio);
    }
  };

  return (
    <section id="upload" className="container reveal" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="section-heading" style={{ marginBottom: '1rem' }}>Initiate <span className="text-gradient-purple">Analysis</span></h2>
        <p style={{ color: 'var(--text-secondary)' }}>Provide your details below to get personalized career insights.</p>
      </div>

      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', width: '100%', padding: '3rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* File Upload Area */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Resume (PDF)</label>
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              style={{
                border: `2px dashed ${isDragging ? 'var(--accent-cyan)' : 'var(--glass-border)'}`,
                borderRadius: '12px',
                padding: '3rem 2rem',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                background: isDragging ? 'rgba(0, 240, 255, 0.05)' : 'rgba(0,0,0,0.2)',
                cursor: 'pointer'
              }}
              onClick={() => document.getElementById('resume-upload').click()}
            >
              <input 
                type="file" 
                id="resume-upload" 
                accept=".pdf,.doc,.docx" 
                onChange={handleFileChange} 
                style={{ display: 'none' }} 
              />
              <div style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--accent-cyan)' }}>
                📄
              </div>
              {file ? (
                <p style={{ color: 'white', fontWeight: '500' }}>Selected: {file.name}</p>
              ) : (
                <>
                  <p style={{ color: 'white', fontWeight: '500', marginBottom: '0.5rem' }}>Drag & drop your resume here</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>or click to browse files</p>
                </>
              )}
            </div>
          </div>

          {/* Portfolio URL */}
          <div>
            <label htmlFor="portfolio" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Portfolio / GitHub URL</label>
            <input 
              type="url" 
              id="portfolio"
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
              placeholder="https://your-portfolio.com"
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: '8px',
                border: '1px solid var(--glass-border)',
                background: 'rgba(0,0,0,0.2)',
                color: 'white',
                fontSize: '1rem',
                fontFamily: 'inherit',
                outline: 'none',
                transition: 'border-color 0.3s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'}
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="btn-primary" 
            disabled={(!file && !portfolio) || isAnalyzing}
            style={{ 
              padding: '1.2rem', 
              fontSize: '1.1rem', 
              marginTop: '1rem',
              opacity: (!file && !portfolio) || isAnalyzing ? 0.5 : 1,
              cursor: (!file && !portfolio) || isAnalyzing ? 'not-allowed' : 'pointer'
            }}
          >
            {isAnalyzing ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="spinner" style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></span>
                Analyzing with AI...
              </span>
            ) : 'Analyze Career Path'}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default UploadSection;
