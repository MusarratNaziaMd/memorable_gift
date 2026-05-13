
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import StartScreen from '@/components/StartScreen';
import Countdown from '@/components/Countdown';
import CakeStage from '@/components/CakeStage';
import PhotoCarousel from '@/components/PhotoCarousel';
import FinalMessage from '@/components/FinalMessage';

export default function BirthdayProject() {
  const [stage, setStage] = useState('start');
  const [isClient, setIsClient] = useState(false);
  const [sparkles, setSparkles] = useState([]);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    setIsClient(true);
    setSparkles([...Array(15)].map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: i * 0.3,
    })));
  }, []);

  // Start music on first tap/click
  useEffect(() => {
    const handler = () => {
      if (audioRef.current && !musicOn) {
        audioRef.current.play().then(() => setMusicOn(true)).catch(() => {});
      }
    };
    window.addEventListener('click', handler, { once: true });
    window.addEventListener('touchstart', handler, { once: true });
    return () => {
      window.removeEventListener('click', handler);
      window.removeEventListener('touchstart', handler);
    };
  }, [musicOn]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
      setMusicOn(false);
    } else {
      audioRef.current.play().then(() => setMusicOn(true)).catch(() => {});
    }
  };

  if (!isClient) return null;

  return (
    <main
      className="fixed inset-0 w-screen h-screen overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #FFF0F5 0%, #FFE4EC 45%, #FADADD 100%)',
      }}
    >
      {/* z-0 — aura blobs behind everything */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.28, 0.38, 0.28] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] rounded-full"
          style={{ background: '#FFD0DD', filter: 'blur(140px)' }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] rounded-full"
          style={{ background: '#FCC0D0', filter: 'blur(140px)' }}
        />
      </div>

      {/* z-10 — stage content */}
      <div className="absolute inset-0 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 0.68, 0, 1.2] }}
            className="absolute inset-0"
          >
            {stage === 'start' && <StartScreen onStart={() => { audioRef.current?.play().then(() => setMusicOn(true)).catch(() => {}); setStage('countdown'); }} />}
            {stage === 'countdown' && <Countdown     onComplete={() => setStage('cake')}      />}
            {stage === 'cake'      && <CakeStage     onComplete={() => setStage('carousel')}  />}
            {stage === 'carousel'  && <PhotoCarousel onComplete={() => setStage('final')} />}
            {stage === 'final'    && <FinalMessage />}
          </motion.div>
        </AnimatePresence>
      </div>

      
      <div className="fixed inset-0 pointer-events-none z-20">
        {sparkles.map((s) => (
          <motion.div
            key={s.id}
            animate={{ y: [0, -120, 0], opacity: [0, 0.6, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 5 + s.id, repeat: Infinity, delay: s.delay }}
            className="absolute text-xl"
            style={{ top: s.top, left: s.left }}
          >
            {['✦', '💗', '✨', '🌸', '💕'][s.id % 5]}
          </motion.div>
        ))}
      </div>

      {/* Floating hearts banner */}
      <div className="fixed top-4 inset-x-0 z-30 pointer-events-none flex justify-center gap-3">
        {['💗', '✨', '🌸', '💕', '✨', '💗'].map((icon, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 2.5, delay: i * 0.3, ease: 'easeInOut' }}
            style={{ fontSize: [18, 14, 20, 16, 14, 18][i] }}
          >
            {icon}
          </motion.span>
        ))}
      </div>

      {/* Background music */}
      <audio
        ref={audioRef}
        src="/audio/song.mp3"
        loop
        preload="auto"
      />

      {/* Music toggle */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-6 right-6 z-[60] flex items-center justify-center w-12 h-12 rounded-full border-2"
        style={{
          background: musicOn ? 'rgba(219,39,119,0.15)' : 'rgba(219,39,119,0.08)',
          borderColor: 'rgba(219,39,119,0.3)',
          backdropFilter: 'blur(8px)',
        }}
      >
        <span className="text-xl">{musicOn ? '🔊' : '🔇'}</span>
      </button>

      {/* z-50 — decorative border on top of everything */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{ border: '6px solid rgba(219, 39, 119,0.12)' }}
      />
    </main>
  );
}
