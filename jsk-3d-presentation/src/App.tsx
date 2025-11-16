import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import './App.css';
import Slide1 from './slides/Slide1';
import Slide2 from './slides/Slide2';
import Slide3 from './slides/Slide3';
import Slide4 from './slides/Slide4';
import Slide5 from './slides/Slide5';
import Slide6 from './slides/Slide6';
import Slide7 from './slides/Slide7';
import Slide8 from './slides/Slide8';
import Slide9 from './slides/Slide9';
import Slide10 from './slides/Slide10';
import Slide11 from './slides/Slide11';

const slides = [
  { id: 1, component: Slide1, title: "JSK DISTRIBUTION - Bilan 2025" },
  { id: 2, component: Slide2, title: "Synthèse Exécutive" },
  { id: 3, component: Slide3, title: "Analyse de la Croissance" },
  { id: 4, component: Slide4, title: "Évolution Mensuelle CA 2025" },
  { id: 5, component: Slide5, title: "Analyse des Achats" },
  { id: 6, component: Slide6, title: "Marge Brute Négative" },
  { id: 7, component: Slide7, title: "Partenaires Clés" },
  { id: 8, component: Slide8, title: "Alerte Créances Clients" },
  { id: 9, component: Slide9, title: "Recommandations - Prix et Marge" },
  { id: 10, component: Slide10, title: "Recommandations - Achats et Trésorerie" },
  { id: 11, component: Slide11, title: "Synthèse Finale 2026" }
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1 && !isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setIsTransitioning(false);
      }, 500);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0 && !isTransitioning) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setIsTransitioning(false);
      }, 500);
    }
  };

  const CurrentSlideComponent = slides[currentSlide].component;

  return (
    <div className="App">
      <div className={`canvas-container ${isTransitioning ? 'transitioning' : ''}`}>
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} />
          <CurrentSlideComponent />
          <OrbitControls enableZoom={true} enablePan={true} />
        </Canvas>
      </div>
      
      <div className="navigation">
        <button 
          onClick={prevSlide} 
          disabled={currentSlide === 0}
          className="nav-button"
        >
          ← Précédent
        </button>
        <div className="slide-indicator">
          <span className="current">{currentSlide + 1}</span>
          <span className="separator">/</span>
          <span className="total">{slides.length}</span>
          <div className="slide-title">{slides[currentSlide].title}</div>
        </div>
        <button 
          onClick={nextSlide} 
          disabled={currentSlide === slides.length - 1}
          className="nav-button"
        >
          Suivant →
        </button>
      </div>

      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default App;
