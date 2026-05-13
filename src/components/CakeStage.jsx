'use client';
import { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

function Flame({ delay = 0 }) {
  return (
    <motion.span
      style={{ fontSize: 24, lineHeight: 1, display: 'block' }}
      animate={{ scale: [1, 1.3, 0.85, 1.15, 1], opacity: [1, 0.75, 1, 0.65, 1] }}
      transition={{ repeat: Infinity, duration: 0.5 + delay * 0.06, ease: 'easeInOut' }}
    >
      🔥
    </motion.span>
  );
}

function Candle({ lit, onBlow, index, total }) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.08 }}
      onClick={lit ? onBlow : undefined}
      className="relative flex flex-col items-center"
      style={{ cursor: lit ? 'pointer' : 'default', width: 24, userSelect: 'none' }}
      whileTap={lit ? { scale: 0.85 } : {}}
    >
      <div className="relative" style={{ height: 30 }}>
        <AnimatePresence>
          {lit && (
            <motion.div
              key="flame"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <Flame delay={index} />
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {!lit && (
            <motion.div
              key="smoke"
              initial={{ scale: 0.5, opacity: 1, y: 0 }}
              animate={{ scale: 2, opacity: 0, y: -35 }}
              transition={{ duration: 0.7 }}
              className="absolute left-1/2 -translate-x-1/2"
              style={{ fontSize: 18, pointerEvents: 'none' }}
            >
              💨
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <motion.div
        animate={lit ? { background: 'linear-gradient(180deg,#FFE4EC,#db2777)' } : { background: '#F8D0D8' }}
        style={{ width: 8, height: 30, borderRadius: 3, boxShadow: lit ? '0 0 6px rgba(219,39,119,0.4)' : 'none' }}
      />
      <div style={{ width: 5, height: 5, borderRadius: '0 0 3px 3px', background: '#db2777', opacity: lit ? 0.6 : 0 }} />
    </motion.div>
  );
}

function Cake({ litCount }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 0.68, 0, 1.2] }}
      className="relative flex flex-col items-center"
    >
      <motion.div
        animate={{ rotate: [0, 1, 0, -1, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      >
        <div style={{
          width: 180, height: 180, borderRadius: '50%',
          background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)',
          border: '4px solid rgba(236,72,153,0.35)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '100px',
          boxShadow: '0 20px 50px rgba(219,39,119,0.2)',
          userSelect: 'none',
        }}>
          🎂
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-3 text-sm font-black tracking-wider"
        style={{ color: '#ec4899' }}
      >
        {litCount > 0 ? `${litCount} candle${litCount > 1 ? 's' : ''} left` : 'all blown out! ✨'}
      </motion.div>
    </motion.div>
  );
}

export default function CakeStage({ onComplete }) {
  const TOTAL = 5;
  const [candles, setCandles] = useState(Array(TOTAL).fill(true));
  const [done, setDone] = useState(false);
  const hasConfettied = useRef(false);

  const handleBlow = useCallback((index) => {
    setCandles(prev => {
      const next = [...prev];
      if (!next[index]) return prev;
      next[index] = false;
      return next;
    });
  }, []);

  const allBlown = candles.every(c => !c);
  const litCount = candles.filter(Boolean).length;

  useEffect(() => {
    if (allBlown && litCount === 0 && !hasConfettied.current) {
      hasConfettied.current = true;
      confetti({ particleCount: 300, spread: 120, origin: { y: 0.5 }, colors: ['#db2777', '#ffffff', '#f472b6', '#ec4899'] });
      const t = setTimeout(() => setDone(true), 800);
      return () => clearTimeout(t);
    }
  }, [allBlown, litCount]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#FFF0F5 0%,#FFE4EC 45%,#FADADD 100%)' }}
    >
      <div className="relative z-10 flex flex-col items-center w-full max-w-md px-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic',
            fontSize: 28, fontWeight: 700, color: '#1f0a12', marginBottom: 30,
          }}
        >
          {allBlown ? 'you did it! 🎉' : 'blow out the candles...'}
        </motion.p>

        {/* Candles */}
        <motion.div
          className="flex items-end justify-center gap-1"
          style={{ height: 70, marginBottom: 10 }}
          animate={done ? { opacity: 0, y: -20 } : {}}
          transition={{ duration: 0.5 }}
        >
          {candles.map((lit, i) => (
            <Candle key={i} lit={lit} index={i} total={TOTAL} onBlow={() => handleBlow(i)} />
          ))}
        </motion.div>

        <Cake litCount={litCount} />

        <AnimatePresence>
          {done && (
            <motion.button
              key="btn"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                confetti({ particleCount: 100, spread: 60, origin: { y: 0.5 }, colors: ['#db2777', '#f472b6', '#ffffff'] });
                setTimeout(() => onComplete(), 300);
              }}
              style={{
                marginTop: 40,
                background: 'linear-gradient(135deg,#db2777,#ec4899,#be185d)',
                color: 'white', border: 'none', padding: '18px 50px', borderRadius: 60,
                fontFamily: "'DM Sans',sans-serif", fontSize: 16, fontWeight: 900,
                letterSpacing: '0.18em', textTransform: 'uppercase', cursor: 'pointer',
                boxShadow: '0 12px 35px rgba(219,39,119,0.4)',
              }}
            >
              Our Memories ✦
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
