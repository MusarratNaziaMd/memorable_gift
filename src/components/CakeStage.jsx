'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// ── SHARED STICKER COMPONENT ──────────────────────────────────
function CakeSticker({ emoji, scale = 1 }) {
  return (
    <motion.div
      style={{
        width: 200, 
        height: 200, 
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(10px)',
        border: '4px solid rgba(244, 114, 182, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '110px', 
        boxShadow: '0 20px 50px rgba(236, 72, 153, 0.25)',
        userSelect: 'none'
      }}
      animate={{ scale: scale }}
    >
      {emoji}
    </motion.div>
  );
}

// ── PHASE 1 ── Happy Birthday Wish ──────────────────────────────────────────
function WishPhase({ onNext }) {
  return (
    <motion.div
      key="wish"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center text-center px-6"
    >
      <motion.div
        className="flex items-center gap-3 mb-8"
        style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 900, letterSpacing: '0.25em', color: '#d4789e', textTransform: 'uppercase' }}
      >
        <span style={{ width: 45, height: '3px', background: 'linear-gradient(90deg,transparent,#f472b6)' }} />
        from the heart
        <span style={{ width: 45, height: '3px', background: 'linear-gradient(90deg,#f472b6,transparent)' }} />
      </motion.div>

      <motion.h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(62px, 18vw, 84px)', fontWeight: 900, color: '#9d0d43', lineHeight: 1, marginBottom: 10 }}>
        Happy <br/><em style={{ fontStyle: 'italic', color: '#e91e8c' }}>Birthday</em>
      </motion.h1>

      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 44, fontWeight: 800, color: '#c2185b', marginBottom: 40 }}>
        Rashmii ♡
      </motion.div>

      <motion.button
        whileHover={{ y: -3, scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onNext}
        style={{
          background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
          color: 'white', border: 'none', padding: '22px 55px', borderRadius: 60,
          fontFamily: "'DM Sans',sans-serif", fontSize: 17, fontWeight: 900, letterSpacing: '0.18em',
          textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 12px 35px rgba(236,72,153,0.4)',
        }}
      >
        See your cake ✦
      </motion.button>
    </motion.div>
  );
}

// ── PHASE 2 ── Cake with Candles ─────────────────────────
function CakeUnblown({ onBlow }) {
  return (
    <motion.div key="cake-unblown" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center text-center">
      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 30, fontWeight: 900, color: '#9d0d43', marginBottom: 45 }}>
        your special cake...
      </p>

      <CakeSticker emoji="🎂" />

      <motion.button
        whileHover={{ y: -3, scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onBlow}
        style={{
          marginTop: 55,
          background: 'white',
          border: '4px solid #f472b6', color: '#c2185b',
          padding: '20px 50px', borderRadius: 60,
          fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 28, fontWeight: 900,
          cursor: 'pointer', boxShadow: '0 10px 25px rgba(236, 72, 153, 0.2)'
        }}
      >
        Blow the candles ✨
      </motion.button>
    </motion.div>
  );
}

// ── PHASE 3 ── Blown + Touch to Cut Button ──────────────────────────────
function CakeBlown({ onCut }) {
  return (
    <motion.div key="cake-blown" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center text-center px-6">
      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 40, fontWeight: 900, color: '#9d0d43', marginBottom: 40 }}>
        Make a wish... 🌸
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        onClick={onCut}
        style={{ cursor: 'pointer', marginBottom: 45 }}
      >
        <CakeSticker emoji="🎂" scale={1.1} /> 
      </motion.div>

      {/* NEW: Dedicated Button for Mobile Interaction */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={onCut}
        style={{
          background: 'rgba(255, 255, 255, 0.95)',
          border: '3px solid #f472b6',
          color: '#db2777',
          padding: '18px 45px',
          borderRadius: '50px',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '16px',
          fontWeight: 900,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          cursor: 'pointer',
          boxShadow: '0 10px 30px rgba(236, 72, 153, 0.25)',
        }}
      >
        Touch to cut the cake 🍰
      </motion.button>

      <motion.p
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ marginTop: 20, fontFamily: "'Cormorant Garamond',serif", fontSize: 19, fontWeight: 700, fontStyle: 'italic', color: '#d4789e' }}
      >
        (or tap the cake directly)
      </motion.p>
    </motion.div>
  );
}

// ── PHASE 4 ── Cake Cut + Memories Button ────────────────────────────────────
function CakeCut({ onComplete }) {
  return (
    <motion.div key="cake-cut" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center px-6">
      <motion.div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 17, fontWeight: 900, letterSpacing: '0.25em', color: '#db2777', textTransform: 'uppercase', marginBottom: 45 }}>
        ✧ a sweet moment ✧
      </motion.div>

      <div style={{ marginBottom: 45 }}>
        <CakeSticker emoji="🍰" />
      </div>

      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 38, fontWeight: 900, color: '#9d0d43', marginBottom: 55 }}>
        Wishes are <br/> coming true ♡
      </motion.div>

      <motion.button
        whileHover={{ y: -3, scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onComplete}
        style={{
          background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
          color: 'white', border: 'none', padding: '22px 65px', borderRadius: 60,
          fontFamily: "'DM Sans',sans-serif", fontSize: 18, fontWeight: 900, letterSpacing: '0.18em',
          textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 15px 40px rgba(236,72,153,0.45)',
        }}
      >
        Our Memories ✦
      </motion.button>
    </motion.div>
  );
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────────
export default function CakeStage({ onComplete }) {
  const [phase, setPhase] = useState('wish');

  const handleBlow = () => {
    setPhase('blown');
    confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 }, colors: ['#f472b6', '#ffffff', '#db2777'] });
  };

  const handleCut = () => {
    setPhase('cut');
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#f472b6', '#c084fc', '#ffffff', '#db2777'] });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(160deg,#fff0f5 0%,#fde8f0 45%,#f3e8ff 100%)' }}>
      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        <AnimatePresence mode="wait">
          {phase === 'wish'  && <WishPhase   onNext={() => setPhase('cake')} />}
          {phase === 'cake'  && <CakeUnblown onBlow={handleBlow} />}
          {phase === 'blown' && <CakeBlown   onCut={handleCut} />}
          {phase === 'cut'   && <CakeCut     onComplete={onComplete} />}
        </AnimatePresence>

        {/* Progress Dots */}
        <div className="flex gap-5 mt-20">
          {['wish', 'cake', 'blown', 'cut'].map(p => (
            <div key={p} style={{ 
              width: 14, height: 14, borderRadius: '50%', 
              background: phase === p ? '#db2777' : '#f9a8d4', 
              opacity: phase === p ? 1 : 0.4, 
              transition: 'all 0.4s ease',
              boxShadow: phase === p ? '0 0 10px rgba(219, 39, 119, 0.4)' : 'none'
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}