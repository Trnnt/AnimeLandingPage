import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Intro from './components/Intro';
import Hero from './components/Hero';
import Narrative from './components/Narrative';
import CharacterMontage from './components/CharacterMontage';
import CharacterGrid from './components/CharacterGrid';
import LoreSection from './components/LoreSection';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AudioController from './components/AudioController';
import RaphaelAssistant from './components/RaphaelAssistant';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0a',
        gap: '2rem',
        position: 'fixed',
        zIndex: 9999
      }}>
        <div style={{ position: 'relative', width: '120px', height: '120px' }}>
          {/* Circular Loader */}
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="4"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="#00bfff"
              strokeWidth="4"
              strokeDasharray="339.292"
              strokeDashoffset={339.292 - (339.292 * progress) / 100}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#00bfff',
            fontFamily: 'Oswald, sans-serif',
            fontSize: '1.2rem'
          }}>
            {progress}%
          </div>
        </div>
        <h1 style={{
          fontFamily: 'Oswald, sans-serif',
          fontSize: '2.5rem',
          color: 'white',
          letterSpacing: '5px',
          textTransform: 'uppercase',
          textAlign: 'center'
        }}>
          THAT TIME I GOT <br /> REINCARNATED AS A SLIME
        </h1>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar />
      <main>
        <Intro />
        <Hero />
        <Narrative />
        <CharacterMontage />
        <CharacterGrid />
        <LoreSection />
        <CTA />
        <RaphaelAssistant />
      </main>
      <Footer />
      <AudioController audioSrc="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" />
    </div>
  );
}

export default App;
