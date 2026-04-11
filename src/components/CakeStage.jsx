// // 'use client';
// // import { useState } from 'react';
// // import { motion, AnimatePresence } from 'framer-motion';
// // import confetti from 'canvas-confetti';

// // export default function CakeStage({ onComplete }) {
// //   const [isBlown, setIsBlown] = useState(false);

// //   const handleBlow = () => {
// //     setIsBlown(true);
    
// //     // Aesthetic pastel confetti
// //     confetti({
// //       particleCount: 150,
// //       spread: 70,
// //       origin: { y: 0.6 },
// //       colors: ['#ff85a2', '#fbb6ce', '#ffffff', '#e8eaf6']
// //     });

// //     // INCREASED TIMING: 3.5s allows the "Make a wish" text to settle
// //     // before the page.jsx exit animation kicks in
// //     setTimeout(onComplete, 3500);
// //   };

// //   return (
// //     <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#fff5f7] to-[#f3f0ff]">
      
// //       {/* 1. SOFT AMBIENT BACKGROUND - Slower transitions for dreamier feel */}
// //       <div className="absolute inset-0 pointer-events-none">
// //         <motion.div 
// //           animate={{ 
// //             opacity: isBlown ? [0.1, 0.4, 0.1] : [0.1, 0.3, 0.1], 
// //             scale: isBlown ? [1, 1.4, 1] : [1, 1.2, 1] 
// //           }}
// //           transition={{ duration: 10, repeat: Infinity }}
// //           className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff85a2] rounded-full blur-[120px]"
// //         />
// //         <motion.div 
// //           animate={{ opacity: [0.1, 0.2, 0.1], scale: [1.2, 1, 1.2] }}
// //           transition={{ duration: 12, repeat: Infinity }}
// //           className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#BDB2FF] rounded-full blur-[100px]"
// //         />
// //       </div>

// //       {/* 2. THE CAKE & CANDLES */}
// //       <div className="relative z-10 flex flex-col items-center">
        
// //         {/* Animated Candles */}
// //         <div className="flex gap-3 mb-[-50px] z-20">
// //           {[1, 2, 3].map((i) => (
// //             <div key={i} className="relative flex flex-col items-center">
// //               <AnimatePresence>
// //                 {!isBlown && (
// //                   <motion.div 
// //                     initial={{ opacity: 0 }}
// //                     animate={{ opacity: 1 }}
// //                     exit={{ opacity: 0, y: -20, filter: "blur(5px)" }} // Smoother exit
// //                     transition={{ duration: 0.8 }}
// //                     className="flex flex-col items-center"
// //                   >
// //                     <motion.div 
// //                       animate={{ 
// //                         scale: [1, 1.2, 1],
// //                         opacity: [0.8, 1, 0.8],
// //                         y: [0, -2, 0]
// //                       }}
// //                       transition={{ repeat: Infinity, duration: 0.6, delay: i * 0.1 }}
// //                       className="w-3 h-5 bg-gradient-to-t from-orange-500 to-yellow-200 rounded-full blur-[1px] shadow-[0_0_8px_#fbbf24]"
// //                     />
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>
// //               <div className="w-3 h-14 bg-gradient-to-b from-white to-pink-200 rounded-full shadow-sm border border-pink-100/50" />
// //             </div>
// //           ))}
// //         </div>

// //         {/* The Cake Emoji */}
// //         <motion.div 
// //           initial={{ scale: 0.8, opacity: 0 }}
// //           animate={{ scale: 1, opacity: 1 }}
// //           className="text-[12rem] drop-shadow-2xl select-none"
// //         >
// //           🎂
// //         </motion.div>

// //         {/* Interaction Button / Wish Message */}
// //         <div className="h-32 flex items-center justify-center">
// //           <AnimatePresence mode="wait">
// //             {!isBlown ? (
// //               <motion.button
// //                 key="blow-btn"
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0, scale: 0.8 }}
// //                 onClick={handleBlow}
// //                 className="px-10 py-4 bg-white/40 backdrop-blur-xl text-[#ff85a2] font-bold text-lg rounded-full border border-white/60 shadow-xl hover:bg-[#ff85a2] hover:text-white transition-all active:scale-95"
// //               >
// //                 Blow the candles ✨
// //               </motion.button>
// //             ) : (
// //               <motion.div
// //                 key="wish-msg"
// //                 initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
// //                 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
// //                 transition={{ duration: 1, delay: 0.5 }}
// //                 className="text-center"
// //               >
// //                 <div className="text-3xl font-serif italic text-[#ff85a2] drop-shadow-sm">
// //                   Make a wish... 🌸
// //                 </div>
// //                 <motion.div 
// //                   initial={{ width: 0 }}
// //                   animate={{ width: "100%" }}
// //                   transition={{ duration: 2, delay: 1 }}
// //                   className="h-[1px] bg-[#ff85a2]/30 mt-2 mx-auto" 
// //                 />
// //               </motion.div>
// //             )}
// //           </AnimatePresence>
// //         </div>
// //       </div>

// //       {/* 3. FLOATING SPARKLES */}
// //       <div className="fixed inset-0 pointer-events-none">
// //         {[...Array(6)].map((_, i) => (
// //           <motion.div
// //             key={i}
// //             animate={{ 
// //               y: [0, -20, 0],
// //               opacity: isBlown ? [0.4, 0.8, 0.4] : [0.2, 0.5, 0.2]
// //             }}
// //             transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
// //             className="absolute text-pink-300"
// //             style={{ 
// //               top: `${20 + i * 15}%`, 
// //               left: `${10 + i * 15}%`,
// //               fontSize: i % 2 === 0 ? '1rem' : '1.5rem'
// //             }}
// //           >
// //             ✦
// //           </motion.div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }


// 'use client';
// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import confetti from 'canvas-confetti';

// // ── PHASE 1 ── Happy Birthday Wish ──────────────────────────────────────────
// function WishPhase({ onNext }) {
//   return (
//     <motion.div
//       key="wish"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0, y: -20 }}
//       transition={{ duration: 0.7 }}
//       className="flex flex-col items-center text-center px-6"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
//         className="flex items-center gap-3 mb-6"
//         style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 300, letterSpacing: '0.22em', color: '#d4789e', textTransform: 'uppercase' }}
//       >
//         <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,transparent,#f9a8d4)', display: 'block' }} />
//         a gift from the heart
//         <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,#f9a8d4,transparent)', display: 'block' }} />
//       </motion.div>

//       <motion.h1
//         initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
//         style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 64, fontWeight: 300, color: '#c2185b', lineHeight: 1.05, marginBottom: 8 }}
//       >
//         Happy <em style={{ fontStyle: 'italic', color: '#e91e8c' }}>Birthday</em>
//       </motion.h1>

//       <motion.div
//         initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
//         style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 28, fontWeight: 300, color: '#9c4b7a', marginBottom: 20 }}
//       >
//         my love ♡
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
//         className="flex items-center gap-3 mb-5" style={{ width: 180 }}
//       >
//         <div style={{ flex: 1, height: '0.5px', background: 'linear-gradient(90deg,transparent,#f9a8d4,transparent)' }} />
//         <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#f9a8d4' }} />
//         <div style={{ flex: 1, height: '0.5px', background: 'linear-gradient(90deg,transparent,#f9a8d4,transparent)' }} />
//       </motion.div>

//       <motion.p
//         initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
//         style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 300, color: '#b56e96', letterSpacing: '0.04em', lineHeight: 1.9, marginBottom: 32 }}
//       >
//         Today the whole universe pauses<br />just to celebrate you, darling.
//       </motion.p>

//       <motion.button
//         initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
//         whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}
//         onClick={onNext}
//         style={{
//           background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
//           color: 'white', border: 'none', padding: '14px 38px', borderRadius: 50,
//           fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: '0.16em',
//           textTransform: 'uppercase', cursor: 'pointer',
//           boxShadow: '0 6px 24px rgba(236,72,153,0.28)',
//         }}
//       >
//         See your cake ✦
//       </motion.button>
//     </motion.div>
//   );
// }

// // ── PHASE 2 ── Cake with Candles (unblown) ───────────────────────────────────
// function CakeUnblown({ onBlow }) {
//   return (
//     <motion.div
//       key="cake-unblown"
//       initial={{ opacity: 0, scale: 0.96 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.6 }}
//       className="flex flex-col items-center text-center"
//     >
//       <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 17, color: '#d4789e', letterSpacing: '0.06em', marginBottom: 18 }}>
//         your special cake is ready...
//       </p>

//       {/* Candles */}
//       <div className="flex gap-3" style={{ marginBottom: -14, zIndex: 3, position: 'relative' }}>
//         {[0, 1, 2].map(i => (
//           <div key={i} className="flex flex-col items-center">
//             <motion.div
//               animate={{ scaleX: [1, 0.85, 1], scaleY: [1, 1.1, 1], opacity: [0.85, 1, 0.85] }}
//               transition={{ repeat: Infinity, duration: 0.55, delay: i * 0.12 }}
//               style={{
//                 width: 10, height: 18,
//                 background: 'linear-gradient(to top,#f97316,#fef08a)',
//                 borderRadius: '50% 50% 30% 30%',
//                 filter: 'blur(0.5px)',
//                 boxShadow: '0 0 8px #fbbf24',
//               }}
//             />
//             <div style={{
//               width: 9, height: 38,
//               background: 'linear-gradient(to bottom,#fbcfe8,#f9a8d4)',
//               borderRadius: 4,
//               border: '0.5px solid rgba(244,114,182,0.25)',
//             }} />
//           </div>
//         ))}
//       </div>

//       {/* Cake GIF — swap src with your own kawaii birthday cake gif */}
//       <motion.div
//         initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 0.6, ease: [0.22, 0.68, 0, 1.2] }}
//         style={{ marginBottom: 6 }}
//       >
//         <img
//           src="./gifs/cake.gif"
//           alt="cute birthday cake"
//           style={{
//             width: 160, height: 160, borderRadius: '50%', objectFit: 'cover',
//             border: '2.5px solid rgba(244,114,182,0.35)',
//             boxShadow: '0 4px 20px rgba(236,72,153,0.18)',
//           }}
//         />
//       </motion.div>

//       <motion.button
//         whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
//         onClick={onBlow}
//         style={{
//           marginTop: 20,
//           background: 'rgba(255,255,255,0.65)', backdropFilter: 'blur(12px)',
//           border: '1.5px solid rgba(244,114,182,0.3)', color: '#c2185b',
//           padding: '13px 34px', borderRadius: 50,
//           fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 20,
//           cursor: 'pointer', boxShadow: '0 4px 20px rgba(236,72,153,0.1)',
//           transition: 'all 0.2s',
//         }}
//       >
//         Blow the candles 🕯️
//       </motion.button>
//     </motion.div>
//   );
// }

// // ── PHASE 3 ── Blown + Touch to Cut ──────────────────────────────────────────
// function CakeBlown({ onCut }) {
//   return (
//     <motion.div
//       key="cake-blown"
//       initial={{ opacity: 0, y: 10 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.7 }}
//       className="flex flex-col items-center text-center"
//     >
//       <motion.div
//         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
//         style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 26, color: '#c2185b', marginBottom: 14, letterSpacing: '0.04em' }}
//       >
//         Make a wish... 🌸
//       </motion.div>

//       <motion.div
//         initial={{ width: 0 }} animate={{ width: 200 }}
//         transition={{ duration: 1.2, delay: 0.4 }}
//         style={{ height: '0.5px', background: 'linear-gradient(90deg,transparent,rgba(244,114,182,0.5),transparent)', margin: '0 auto 18px' }}
//       />

//       {/* GIF holding cake — swap with your preferred kawaii gif */}
//       <motion.div
//         initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
//         transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 0.68, 0, 1.2] }}
//         style={{ marginBottom: 12 }}
//       >
//         <img
//           src="./gifs/cake_giving.gif"
//           alt="holding birthday cake"
//           style={{
//             width: 140, height: 140, borderRadius: '50%', objectFit: 'cover',
//             border: '2.5px solid rgba(244,114,182,0.35)',
//             boxShadow: '0 4px 20px rgba(236,72,153,0.18)',
//           }}
//         />
//       </motion.div>

//       <motion.p
//         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
//         style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 300, letterSpacing: '0.18em', color: '#d4789e', textTransform: 'uppercase', marginBottom: 16 }}
//       >
//         touch anywhere to cut the cake
//       </motion.p>

//       {/* Pulsing cake tap target */}
//       <motion.div
//         animate={{ scale: [1, 1.07, 1] }}
//         transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
//         onClick={onCut}
//         style={{ fontSize: 80, cursor: 'pointer', userSelect: 'none' }}
//       >
//         🎂
//       </motion.div>
//     </motion.div>
//   );
// }

// // ── PHASE 4 ── Cake Cut + Memories Button ────────────────────────────────────
// function CakeCut({ onComplete }) {
//   return (
//     <motion.div
//       key="cake-cut"
//       initial={{ opacity: 0, scale: 0.93 }}
//       animate={{ opacity: 1, scale: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.7 }}
//       className="flex flex-col items-center text-center px-6"
//     >
//       <motion.div
//         initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
//         className="flex items-center gap-3 mb-5"
//         style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 300, letterSpacing: '0.22em', color: '#d4789e', textTransform: 'uppercase' }}
//       >
//         <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,transparent,#f9a8d4)', display: 'block' }} />
//         now let's make memories
//         <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,#f9a8d4,transparent)', display: 'block' }} />
//       </motion.div>

//       <motion.div
//         initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
//         transition={{ delay: 0.15, duration: 0.55, ease: [0.22, 0.68, 0, 1.2] }}
//         style={{ fontSize: 84, marginBottom: 12 }}
//       >
//         🍰
//       </motion.div>

//       <motion.div
//         initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
//         style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 24, color: '#c2185b', marginBottom: 8 }}
//       >
//         Cake is cut, wishes are made ♡
//       </motion.div>

//       <motion.p
//         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
//         style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 300, color: '#b56e96', letterSpacing: '0.04em', lineHeight: 1.85, marginBottom: 30 }}
//       >
//         Ready to relive  beautiful memories?
//       </motion.p>

//       <motion.button
//         initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
//         whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}
//         onClick={onComplete}
//         style={{
//           background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
//           color: 'white', border: 'none', padding: '14px 38px', borderRadius: 50,
//           fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: '0.16em',
//           textTransform: 'uppercase', cursor: 'pointer',
//           boxShadow: '0 6px 24px rgba(236,72,153,0.28)',
//         }}
//       >
//         Our Memories ✦
//       </motion.button>
//     </motion.div>
//   );
// }

// // ── MAIN EXPORT ───────────────────────────────────────────────────────────────
// const PHASES = ['wish', 'cake', 'blown', 'cut'];

// export default function CakeStage({ onComplete }) {
//   const [phase, setPhase] = useState('wish');

//   const handleBlow = () => {
//     setPhase('blown');
//     confetti({
//       particleCount: 160,
//       spread: 75,
//       origin: { y: 0.6 },
//       colors: ['#f472b6', '#fbb6ce', '#ffffff', '#e879f9', '#fbcfe8'],
//     });
//   };

//   const handleCut = () => {
//     setPhase('cut');
//     confetti({
//       particleCount: 100,
//       spread: 60,
//       origin: { y: 0.55 },
//       colors: ['#f472b6', '#fbb6ce', '#c084fc', '#ffffff'],
//       shapes: ['circle'],
//     });
//   };

//   return (
//     <div
//       className="relative min-h-screen flex items-center justify-center overflow-hidden"
//       style={{ background: 'linear-gradient(160deg,#fff0f5 0%,#fde8f0 45%,#f3e8ff 100%)' }}
//     >
//       {/* Blobs */}
//       <div className="absolute pointer-events-none"
//         style={{ width: 300, height: 300, top: -70, left: -60, borderRadius: '50% 0 50% 0', background: '#fda4cf', opacity: 0.14 }} />
//       <div className="absolute pointer-events-none"
//         style={{ width: 200, height: 200, bottom: -40, right: -30, borderRadius: '0 50% 0 50%', background: '#c084fc', opacity: 0.11 }} />

//       {/* Floating petals */}
//       {['🌸','🩷','🌷',,'🌸','⁎'].map((icon, i) => (
//         <motion.span
//           key={i}
//           className="absolute pointer-events-none text-sm"
//           style={{ left: `${[10,78,55,25,88,42][i]}%`, top: `${[68,72,78,62,58,75][i]}%` }}
//           animate={{ y: [0, -110], opacity: [0, 0.5, 0.25, 0], rotate: [0, 20] }}
//           transition={{ duration: 5 + i * 0.4, repeat: Infinity, delay: i * 0.9, ease: 'easeInOut' }}
//         >
//           {icon}
//         </motion.span>
//       ))}

//       {/* Phase content */}
//       <div className="relative z-10 flex flex-col items-center w-full max-w-sm">
//         <AnimatePresence mode="wait">
//           {phase === 'wish'  && <WishPhase   key="wish"  onNext={() => setPhase('cake')} />}
//           {phase === 'cake'  && <CakeUnblown key="cake"  onBlow={handleBlow} />}
//           {phase === 'blown' && <CakeBlown   key="blown" onCut={handleCut} />}
//           {phase === 'cut'   && <CakeCut     key="cut"   onComplete={onComplete} />}
//         </AnimatePresence>

//         {/* Progress dots */}
//         <div className="flex gap-2 mt-8">
//           {PHASES.map(p => (
//             <motion.div
//               key={p}
//               animate={{
//                 scale: phase === p ? 1.3 : 1,
//                 opacity: phase === p ? 1 : 0.35,
//                 background: phase === p ? '#ec4899' : '#f9a8d4',
//               }}
//               transition={{ duration: 0.3 }}
//               style={{ width: 7, height: 7, borderRadius: '50%' }}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// ── SHARED STICKER COMPONENT ──────────────────────────────────
// Using a consistent glass-morphism container for the cake
function CakeSticker({ emoji, scale = 1 }) {
  return (
    <motion.div
      style={{
        width: 160,
        height: 160,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.45)',
        backdropFilter: 'blur(10px)',
        border: '2px solid rgba(244, 114, 182, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '85px',
        boxShadow: '0 12px 35px rgba(236, 72, 153, 0.12)',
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
        className="flex items-center gap-3 mb-6"
        style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: '0.22em', color: '#d4789e', textTransform: 'uppercase' }}
      >
        <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,transparent,#f9a8d4)' }} />
        a gift from the heart
        <span style={{ width: 36, height: '0.5px', background: 'linear-gradient(90deg,#f9a8d4,transparent)' }} />
      </motion.div>

      <motion.h1 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 64, color: '#c2185b', lineHeight: 1.05, marginBottom: 8 }}>
        Happy <em style={{ fontStyle: 'italic', color: '#e91e8c' }}>Birthday</em>
      </motion.h1>

      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 28, color: '#9c4b7a', marginBottom: 32 }}>
        my love ♡
      </motion.div>

      <motion.button
        whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}
        onClick={onNext}
        style={{
          background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
          color: 'white', border: 'none', padding: '14px 38px', borderRadius: 50,
          fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: '0.16em',
          textTransform: 'uppercase', cursor: 'pointer', boxShadow: '0 6px 24px rgba(236,72,153,0.28)',
        }}
      >
        See your cake ✦
      </motion.button>
    </motion.div>
  );
}

// ── PHASE 2 ── Cake with Candles (Ready to be blown) ─────────────────────────
function CakeUnblown({ onBlow }) {
  return (
    <motion.div key="cake-unblown" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center text-center">
      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 18, color: '#d4789e', marginBottom: 25 }}>
        your special cake is ready...
      </p>

      {/* 🎂 Emoji has candles built-in */}
      <CakeSticker emoji="🎂" />

      <motion.button
        whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}
        onClick={onBlow}
        style={{
          marginTop: 35,
          background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)',
          border: '1.5px solid rgba(244,114,182,0.3)', color: '#c2185b',
          padding: '13px 34px', borderRadius: 50,
          fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 20,
          cursor: 'pointer',
        }}
      >
        Blow the candles ✨
      </motion.button>
    </motion.div>
  );
}

// ── PHASE 3 ── Blown (No Candles) + Touch to Cut ──────────────────────────────
function CakeBlown({ onCut }) {
  return (
    <motion.div key="cake-blown" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center text-center">
      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 26, color: '#c2185b', marginBottom: 25 }}>
        Make a wish... 🌸
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        onClick={onCut}
        style={{ cursor: 'pointer', marginBottom: 25 }}
      >
        {/* 🍰 or a custom sticker representing a cake without lit candles */}
        <CakeSticker emoji="🎂" /> 
      </motion.div>

      <motion.p
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ repeat: Infinity, duration: 2 }}
        style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: '0.18em', color: '#d4789e', textTransform: 'uppercase' }}
      >
        touch to cut the cake
      </motion.p>
    </motion.div>
  );
}

// ── PHASE 4 ── Cake Cut + Memories Button ────────────────────────────────────
function CakeCut({ onComplete }) {
  return (
    <motion.div key="cake-cut" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center px-6">
      <motion.div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, letterSpacing: '0.22em', color: '#d4789e', textTransform: 'uppercase', marginBottom: 25 }}>
        ✧ a sweet moment to share ✧
      </motion.div>

      <div style={{ marginBottom: 25 }}>
        <CakeSticker emoji="🍰" />
      </div>

      <motion.div style={{ fontFamily: "'Cormorant Garamond',serif", fontStyle: 'italic', fontSize: 24, color: '#c2185b', marginBottom: 35 }}>
        Wishes are on their way ♡
      </motion.div>

      <motion.button
        whileHover={{ y: -2, scale: 1.03 }} whileTap={{ scale: 0.97 }}
        onClick={onComplete}
        style={{
          background: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)',
          color: 'white', border: 'none', padding: '14px 38px', borderRadius: 50,
          fontFamily: "'DM Sans',sans-serif", fontSize: 12, letterSpacing: '0.16em',
          textTransform: 'uppercase', cursor: 'pointer',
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
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#f472b6', '#ffffff'] });
  };

  const handleCut = () => {
    setPhase('cut');
    confetti({ particleCount: 120, spread: 60, origin: { y: 0.6 }, colors: ['#f472b6', '#c084fc', '#ffffff'] });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(160deg,#fff0f5 0%,#fde8f0 45%,#f3e8ff 100%)' }}>
      <div className="relative z-10 flex flex-col items-center w-full max-w-sm">
        <AnimatePresence mode="wait">
          {phase === 'wish'  && <WishPhase   onNext={() => setPhase('cake')} />}
          {phase === 'cake'  && <CakeUnblown onBlow={handleBlow} />}
          {phase === 'blown' && <CakeBlown   onCut={handleCut} />}
          {phase === 'cut'   && <CakeCut     onComplete={onComplete} />}
        </AnimatePresence>

        <div className="flex gap-2 mt-12">
          {['wish', 'cake', 'blown', 'cut'].map(p => (
            <div key={p} style={{ width: 6, height: 6, borderRadius: '50%', background: phase === p ? '#ec4899' : '#f9a8d4', opacity: phase === p ? 1 : 0.3, transition: 'all 0.3s' }} />
          ))}
        </div>
      </div>
    </div>
  );
}