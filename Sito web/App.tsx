
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TIMELINE } from './constants';
import { generateSceneImage } from './services/geminiService';
import { Scene } from './types';

// Helper Components
const ParallaxElement: React.FC<{ item: any; scroll: number }> = ({ item, scroll }) => {
  const yOffset = scroll * item.speed * 300;
  
  const renderIcon = () => {
    switch (item.type) {
      case 'truffle': return '🍄';
      case 'spice': return '🌿';
      case 'pasta': return '🍝';
      case 'coin': return '🪙';
      default: return '✨';
    }
  };

  return (
    <div 
      className="absolute text-4xl pointer-events-none opacity-40 blur-[1px] animate-float transition-transform duration-300 ease-out"
      style={{
        left: `${item.position.x}%`,
        top: `${item.position.y}%`,
        transform: `translateY(${yOffset}px)`
      }}
    >
      {renderIcon()}
    </div>
  );
};

const App: React.FC = () => {
  const [scroll, setScroll] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [images, setImages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = winScroll / height;
    setScroll(scrolled);

    // Update active scene
    let currentIdx = 0;
    TIMELINE.forEach((scene, idx) => {
      if (scrolled >= scene.trigger) {
        currentIdx = idx;
      }
    });
    setActiveIdx(currentIdx);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  // Image preloading logic
  useEffect(() => {
    const currentScene = TIMELINE[activeIdx];
    if (currentScene && !images[currentScene.id] && !loading[currentScene.id]) {
      setLoading(prev => ({ ...prev, [currentScene.id]: true }));
      generateSceneImage(currentScene.imagePrompt).then(url => {
        if (url) {
          setImages(prev => ({ ...prev, [currentScene.id]: url }));
        }
        setLoading(prev => ({ ...prev, [currentScene.id]: false }));
      });
    }

    // Preload next scene image
    if (activeIdx < TIMELINE.length - 1) {
      const nextScene = TIMELINE[activeIdx + 1];
      if (!images[nextScene.id] && !loading[nextScene.id]) {
        setLoading(prev => ({ ...prev, [nextScene.id]: true }));
        generateSceneImage(nextScene.imagePrompt).then(url => {
          if (url) {
            setImages(prev => ({ ...prev, [nextScene.id]: url }));
          }
          setLoading(prev => ({ ...prev, [nextScene.id]: false }));
        });
      }
    }
  }, [activeIdx, images, loading]);

  const activeScene = TIMELINE[activeIdx];

  return (
    <div className="relative min-h-[600vh] w-full bg-[#050505] overflow-x-hidden">
      {/* Fixed Background Layer */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden">
        {/* Main Scene Image */}
        <div className="absolute inset-0 transition-opacity duration-1000 ease-in-out">
          {images[activeScene.id] ? (
            <img 
              src={images[activeScene.id]} 
              alt={activeScene.title}
              className="w-full h-full object-cover scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-black">
              <div className="text-copper animate-pulse flex flex-col items-center">
                <div className="w-12 h-12 border-4 border-copper border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="font-serif tracking-widest uppercase text-sm">Evocando il passato...</p>
              </div>
            </div>
          )}
          {/* Overlay Vingette */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90 pointer-events-none" />
        </div>

        {/* Parallax elements for the current scene */}
        {activeScene.parallaxItems.map((item, idx) => (
          <ParallaxElement key={`${activeScene.id}-item-${idx}`} item={item} scroll={scroll} />
        ))}
      </div>

      {/* Narrative Layer */}
      <div className="relative z-10 w-full">
        {TIMELINE.map((scene, idx) => (
          <section 
            key={scene.id}
            className="h-[100vh] w-full flex flex-col items-center justify-center px-4 md:px-20 text-center pointer-events-none"
          >
            <div className={`transition-all duration-700 max-w-4xl ${
              activeIdx === idx ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
            }`}>
              <h3 className="text-copper tracking-[0.3em] uppercase text-xs md:text-sm mb-4">
                {scene.subtitle}
              </h3>
              <h2 className="text-5xl md:text-8xl font-bold mb-8 text-white drop-shadow-2xl">
                {scene.title}
              </h2>
              
              <div className="bg-black/40 backdrop-blur-md p-8 border-l-4 border-copper shadow-amber pointer-events-auto">
                <p className="text-lg md:text-2xl leading-relaxed italic text-gray-200">
                  "{scene.narrative}"
                </p>
                
                {scene.dialogue && (
                  <div className="mt-8 pt-8 border-t border-white/10 text-left">
                    <span className="block text-copper text-xs tracking-widest uppercase mb-2 font-bold">
                      {scene.dialogue.speaker}
                    </span>
                    <p className="text-xl md:text-3xl text-white font-serif tracking-wide leading-tight">
                      {scene.dialogue.text}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Progress Indicator */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {TIMELINE.map((_, idx) => (
          <div 
            key={idx}
            className={`w-1 h-8 transition-all duration-300 ${
              activeIdx === idx ? 'bg-copper scale-x-150' : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Footer / CTA Section (Absolute at end) */}
      <div className="relative z-20 h-[100vh] w-full flex items-center justify-center bg-black/95">
        <div className="text-center p-12 border-2 border-copper bg-black/50 backdrop-blur-xl max-w-2xl mx-4">
          <h2 className="text-4xl font-serif text-white mb-6 uppercase tracking-widest">Lo Scrigno è Aperto</h2>
          <p className="text-xl text-gray-300 mb-8 italic">
            Porta a casa tua il segreto di Ferrara. Realizzato oggi secondo il disciplinare DE.C.O. 2024.
          </p>
          <button 
            className="bg-copper text-white px-12 py-4 rounded-none font-serif text-lg tracking-widest hover:bg-amber-700 transition-colors uppercase shadow-amber"
            onClick={() => window.open('https://example.com/shop', '_blank')}
          >
            Acquista il Pasticcio
          </button>
          <p className="mt-6 text-gray-500 text-sm">
            Un'opera di Pietro Rizzo &bull; Ferrara, Italia
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
