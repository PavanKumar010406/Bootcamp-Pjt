import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import UploadSection from './components/UploadSection';
import AnalysisDashboard from './components/AnalysisDashboard';
import { analyzeCareer } from './utils/mockData';

function App() {
  const [analysisData, setAnalysisData] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal');
      for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          reveals[i].classList.add('active');
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on load
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [analysisData]);

  const handleAnalyze = async (file, portfolioUrl) => {
    setIsAnalyzing(true);
    setAnalysisData(null);
    
    // Smooth scroll to upload section
    document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' });

    try {
      const result = await analyzeCareer(file, portfolioUrl);
      setAnalysisData(result);
      
      // Give DOM time to render the results section then scroll to it
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <>
      <div className="bg-grid"></div>
      
      {/* Simple Header */}
      <header style={{ position: 'fixed', top: 0, width: '100%', padding: '1.5rem 2rem', zIndex: 50, background: 'rgba(5,5,5,0.8)', backdropFilter: 'blur(10px)', borderBottom: '1px solid var(--glass-border)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 'bold', fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>
            Mentor<span className="text-gradient">.ai</span>
          </div>
          <nav>
            <a href="#upload" style={{ color: 'var(--text-secondary)', marginRight: '1.5rem' }}>Upload</a>
            <a href="https://github.com/PavanKumar010406" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}>Creator</a>
          </nav>
        </div>
      </header>

      <main style={{ paddingTop: '80px' }}>
        <Hero />
        <UploadSection onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        {analysisData && <AnalysisDashboard data={analysisData} />}
      </main>
      
      {/* Simple Footer */}
      <footer style={{ padding: '3rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
        <p>© 2026 AI Career Mentor PP. Built for excellence.</p>
      </footer>
    </>
  );
}

export default App;
