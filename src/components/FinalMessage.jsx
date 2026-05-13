'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const letter = `Happy Birthday, Krishna 🎉



You have always been a great support system throughout our office journey. Your positivity, kindness, and friendly nature make the workplace brighter and more enjoyable for everyone around you.

We wish you a life filled with happiness, good health, success, and countless memorable moments. May you continue to inspire and spread joy wherever you go.

Have a fantastic birthday and an amazing year ahead! ✨
`;

export default function FinalMessage() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpened(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FFF0F5 0%, #FFE4EC 45%, #FADADD 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] rounded-full opacity-15 pointer-events-none"
        style={{ background: '#db2777', filter: 'blur(120px)' }} />
      <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] rounded-full opacity-10 pointer-events-none"
        style={{ background: '#f472b6', filter: 'blur(120px)' }} />

      {/* Greeting Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 0.68, 0, 1.2] }}
        className="relative max-w-md w-[92%] mx-auto"
        style={{ perspective: 1000 }}
      >
        <AnimatePresence mode="wait">
          {!opened ? (
            /* ── FRONT COVER ── */
            <motion.div
              key="cover"
              initial={{ opacity: 0, rotateY: -180 }}
              animate={{ opacity: 1, rotateY: 0 }}
              exit={{ rotateY: 180, opacity: 0 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              onClick={() => setOpened(true)}
              className="relative cursor-pointer rounded-3xl p-12 text-center overflow-hidden"
              style={{
                background: 'linear-gradient(145deg, #db2777, #ec4899)',
                boxShadow: '0 20px 60px rgba(219,39,119,0.3)',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
                minHeight: 360,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="text-6xl mb-6"
              >
                💌
              </motion.div>
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(36px, 8vw, 52px)',
                fontWeight: 900,
                color: 'white',
                lineHeight: 1.2,
                fontStyle: 'italic',
              }}>
                A Little Note
              </h1>
              <div style={{
                width: 60, height: 2, background: 'rgba(255,255,255,0.5)',
                margin: '16px auto',
              }} />
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13, fontWeight: 700,
                color: 'rgba(255,255,255,0.8)',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}>
                tap to open ✦
              </p>
              {/* Decorative hearts */}
              <div className="absolute top-4 left-4 text-2xl opacity-30">💗</div>
              <div className="absolute bottom-4 right-4 text-2xl opacity-30">✨</div>
              <div className="absolute top-4 right-4 text-xl opacity-20">🌸</div>
              <div className="absolute bottom-4 left-4 text-xl opacity-20">💕</div>
            </motion.div>
          ) : (
            /* ── INSIDE (LETTER) ── */
            <motion.div
              key="letter"
              initial={{ rotateY: -180, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
              className="relative rounded-3xl p-10 md:p-12 text-center"
              style={{
                background: 'rgba(255,242,248,0.92)',
                backdropFilter: 'blur(20px)',
                border: '2px solid rgba(236,72,153,0.3)',
                boxShadow: '0 20px 80px rgba(219,39,119,0.15)',
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'hidden',
              }}
            >
              {/* Top decoration */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                className="text-4xl mb-4"
              >
                💌
              </motion.div>

              {/* Heading */}
              <h1 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(28px, 6vw, 40px)',
                fontWeight: 900,
                color: '#db2777',
                fontStyle: 'italic',
                marginBottom: 4,
              }}>
                A Little Note
              </h1>

              {/* Divider */}
              <div className="flex items-center gap-2 mx-auto my-4" style={{ width: '50%' }}>
                <div className="flex-1 h-[1.5px]" style={{ background: 'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
                <div className="w-2 h-2 rounded-full" style={{ background: '#db2777' }} />
                <div className="flex-1 h-[1.5px]" style={{ background: 'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
              </div>

              {/* Letter body */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-left leading-relaxed whitespace-pre-line"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '19px',
                  fontWeight: 600,
                  color: '#1f0a12',
                  lineHeight: 1.7,
                }}
              >
                {letter}
              </motion.div>

              {/* Signature */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-6 text-right"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontStyle: 'italic',
                  fontSize: '20px',
                  fontWeight: 700,
                  color: '#8c5c72',
                }}
              >
                — With love
              </motion.div>

              {/* Bottom */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
                className="mt-6 text-2xl flex justify-center gap-4"
              >
                <span>✨</span><span>🎂</span><span>✨</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
