
'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StartScreen from '../components/StartScreen';
import Countdown from '../components/Countdown';
import CakeStage from '../components/CakeStage';
import PhotoCarousel from '../components/PhotoCarousel';
import FinalMessage from '../components/FinalMessage';

export default function BirthdayProject() {
  const [stage, setStage] = useState('start');
  const [isClient, setIsClient] = useState(false);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    setIsClient(true);
    // Exact same as PhotoCarousel
    setSparkles([...Array(15)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: i * 0.3,
    })));
  }, []);

  if (!isClient) return null;

  return (
    <main
      className="fixed inset-0 w-screen h-screen overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #fff0f5 0%, #fde8f0 45%, #f3e8ff 100%)',
      }}
    >
      {/* z-0 — aura blobs behind everything */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.38, 0.28] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] rounded-full"
          style={{ background: '#ffd1dc', filter: 'blur(140px)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] rounded-full"
          style={{ background: '#e0dbff', filter: 'blur(140px)' }}
        />
      </div>

      {/* z-10 — stage content */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {stage === 'start'     && <StartScreen  onStart={()   => setStage('countdown')} />}
            {stage === 'countdown' && <Countdown     onComplete={() => setStage('cake')}      />}
            {stage === 'cake'      && <CakeStage     onComplete={() => setStage('carousel')}  />}
            {stage === 'carousel'  && <PhotoCarousel onComplete={() => setStage('final')}     />}
            {stage === 'final'     && <FinalMessage />}
          </motion.div>
        </AnimatePresence>
      </div>

      
      <div className="fixed inset-0 pointer-events-none z-20">
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            animate={{ y: [0, -120, 0], opacity: [0, 0.6, 0] }}
            transition={{ duration: 5 + s.id, repeat: Infinity, delay: s.delay }}
            className="absolute text-xl"
            style={{ top: s.top, left: s.left }}
          >
            🩷
          </motion.div>
        ))}
      </div>

      {/* z-50 — decorative border on top of everything */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{ border: '6px solid rgba(255,182,210,0.18)' }}
      />
    </main>
  );
}
