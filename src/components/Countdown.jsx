// 'use client';
// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// export default function Countdown({ onComplete }) {
//   const [count, setCount] = useState(3);

//   useEffect(() => {
//     if (count > 0) {
//       const timer = setTimeout(() => setCount(count - 1), 1000);
//       return () => clearTimeout(timer);
//     } else {
//       onComplete();
//     }
//   }, [count, onComplete]);

//   return (
//     <div className="flex flex-col items-center justify-center">
//       <AnimatePresence mode="wait">
//         <motion.div
//           key={count}
//           initial={{ opacity: 0, scale: 0.2 }}
//           animate={{ opacity: 1, scale: 1 }}
//           exit={{ opacity: 0, scale: 2 }}
//           transition={{ duration: 0.5 }}
//           className="text-[12rem] font-black text-[#ff85a2] drop-shadow-2xl"
//         >
//           {count > 0 ? count : "✨"}
//         </motion.div>
//       </AnimatePresence>
//       <p className="text-[#a881af] font-medium tracking-widest mt-4">HOLD YOUR BREATH...</p>
//     </div>
//   );
// }

'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const subLabels = {
  3: 'hold your breath, my love...',
  2: 'something beautiful is coming...',
  1: 'almost there, darling...',
  0: "it's time ♡",
};

const activeDots = {
  3: [0],
  2: [0, 1],
  1: [0, 1, 2],
  0: [0, 1, 2],
};

export default function Countdown({ onComplete }) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1200);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => onComplete(), 900);
      return () => clearTimeout(timer);
    }
  }, [count, onComplete]);

  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #fde8f0 40%, #fce4f2 70%, #f9e4fb 100%)' }}
    >
      {/* Petal blobs */}
      <div className="absolute -top-16 -left-12 w-72 h-72 opacity-20 pointer-events-none"
        style={{ background: '#fda4cf', borderRadius: '50% 0 50% 0' }} />
      <div className="absolute -bottom-8 -right-5 w-48 h-48 opacity-15 pointer-events-none"
        style={{ background: '#f9a8d4', borderRadius: '0 50% 0 50%' }} />

      {/* Floating petals */}
      {['🌸', '✿', '🌷', '✦', '🌸', '⁎'].map((icon, i) => (
        <motion.span
          key={i}
          className="absolute pointer-events-none text-sm"
          style={{
            left: `${[10, 78, 55, 25, 88, 42][i]}%`,
            top: `${[68, 72, 78, 62, 58, 75][i]}%`,
          }}
          animate={{ y: [0, -110], opacity: [0, 0.55, 0.25, 0], rotate: [0, 20] }}
          transition={{
            duration: 5 + i * 0.4,
            repeat: Infinity,
            delay: i * 0.9,
            ease: 'easeInOut',
          }}
        >
          {icon}
        </motion.span>
      ))}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center">

        {/* Top label */}
        <div
          className="flex items-center gap-3 mb-8"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 300, letterSpacing: '0.22em', color: '#d4789e', textTransform: 'uppercase' }}
        >
          <span style={{ display: 'block', width: 40, height: '0.5px', background: 'linear-gradient(90deg, transparent, #f9a8d4)' }} />
          something magical awaits
          <span style={{ display: 'block', width: 40, height: '0.5px', background: 'linear-gradient(90deg, #f9a8d4, transparent)' }} />
        </div>

        {/* Number ring */}
        <div
          className="flex items-center justify-center relative"
          style={{
            width: 220,
            height: 220,
            borderRadius: '50%',
            border: '1.5px solid rgba(244,114,182,0.25)',
            background: 'rgba(255,255,255,0.55)',
            boxShadow: '0 0 0 12px rgba(253,216,229,0.18), 0 0 0 24px rgba(253,216,229,0.08)',
          }}
        >
          {/* Inner dashed ring */}
          <div className="absolute inset-2 rounded-full pointer-events-none"
            style={{ border: '0.5px dashed rgba(244,114,182,0.3)' }} />

          <AnimatePresence mode="wait">
            <motion.div
              key={count}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.8 }}
              transition={{ duration: 0.5, ease: [0.22, 0.68, 0, 1.3] }}
            >
              {count > 0 ? (
                <span
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: '120px',
                    fontWeight: 300,
                    color: '#c2185b',
                    lineHeight: 1,
                    letterSpacing: '-4px',
                    display: 'block',
                  }}
                >
                  {count}
                </span>
              ) : (
                <motion.span
                  animate={{ scale: [1, 1.12, 1], rotate: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  style={{ fontSize: '60px', display: 'block' }}
                >
                  🌸
                </motion.span>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dots */}
        <div className="flex gap-2 mt-7">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{
                scale: activeDots[count].includes(i) ? 1.25 : 1,
                opacity: activeDots[count].includes(i) ? 1 : 0.35,
                background: activeDots[count].includes(i) ? '#ec4899' : '#f9a8d4',
              }}
              transition={{ duration: 0.4 }}
              style={{ width: 7, height: 7, borderRadius: '50%' }}
            />
          ))}
        </div>

        {/* Bottom label */}
        <AnimatePresence mode="wait">
          <motion.p
            key={count}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: 'italic',
              fontSize: '16px',
              fontWeight: 300,
              color: '#9c4b7a',
              marginTop: '22px',
              letterSpacing: '0.06em',
            }}
          >
            {subLabels[count]}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
