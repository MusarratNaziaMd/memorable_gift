// 'use client';
// import { motion } from 'framer-motion';

// export default function StartScreen({ onStart }) {
//   return (
//     <motion.div 
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="glass-card p-12 text-center max-w-lg shadow-[0_20px_50px_rgba(255,133,162,0.2)]"
//     >
//       <motion.div
//         animate={{ scale: [1, 1.1, 1] }}
//         transition={{ repeat: Infinity, duration: 4 }}
//         className="text-6xl mb-6"
//       >
//         💌
//       </motion.div>
//       <h1 className="text-4xl font-bold text-[#ff85a2] mb-4 font-serif">
//         Hey Beautiful!
//       </h1>
//       <p className="text-[#a881af] mb-8 leading-relaxed">
//         I made something special just for you. Ready to dive into the magic?
//       </p>
//       <button 
//         onClick={onStart}
//         className="bg-[#ff85a2] text-white px-10 py-4 rounded-full font-bold tracking-wide hover:shadow-pink-glow transition-all active:scale-95"
//       >
//         OPEN SURPRISE ✨
//       </button>
//     </motion.div>
//   );
// }
'use client';
import { motion } from 'framer-motion';

export default function StartScreen({ onStart }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #fde8f0 40%, #fce4f2 70%, #f9e4fb 100%)' }}
    >
      {/* Soft petal blobs */}
      <div className="absolute -top-20 -left-16 w-80 h-80 rounded-[50%_0_50%_0] opacity-20"
        style={{ background: '#fda4cf' }} />
      <div className="absolute -bottom-10 -right-10 w-52 h-52 rounded-[50%_0_50%_0] opacity-15"
        style={{ background: '#f9a8d4' }} />
      <div className="absolute top-10 right-5 w-36 h-36 rounded-full opacity-20"
        style={{ background: '#fbcfe8' }} />

      {/* Floating petals */}
      {['🌸', '✿', '🌷', '✦', '🌸'].map((icon, i) => (
        <motion.span
          key={i}
          className="absolute text-sm pointer-events-none"
          style={{
            left: `${[12, 80, 60, 30, 90][i]}%`,
            top: `${[70, 75, 80, 65, 60][i]}%`,
          }}
          animate={{ y: [-0, -90], opacity: [0, 0.5, 0.3, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: [0, 1.5, 3, 4.5, 2][i],
            ease: 'easeInOut',
          }}
        >
          {icon}
        </motion.span>
      ))}

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 0.68, 0, 1.2] }}
        className="relative text-center px-12 py-14 max-w-sm w-[90%]"
        style={{
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(18px)',
          border: '1px solid rgba(255,180,210,0.35)',
          borderRadius: '28px',
          boxShadow: '0 8px 48px rgba(230,100,160,0.12), 0 2px 12px rgba(220,80,150,0.07)',
        }}
      >
        {/* Ribbon badge */}
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-[11px] tracking-widest uppercase px-5 py-1 rounded-full"
          style={{ background: '#f472b6', fontFamily: "'DM Sans', sans-serif" }}
        >
          A surprise just for you
        </div>

        {/* Kawaii GIF */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 0.68, 0, 1.2] }}
          className="mb-5 flex justify-center"
        >
          <img
            src="./gifs/start.gif"
            alt="kawaii anime girl"
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '3px solid rgba(244,114,182,0.4)',
              boxShadow: '0 4px 20px rgba(236,72,153,0.2)',
            }}
          />
        </motion.div>

        {/* Headline */}
        <h1
          className="text-4xl font-light leading-tight mb-3"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#c2185b',
            letterSpacing: '0.01em',
          }}
        >
          For My{' '}
          <em style={{ fontStyle: 'italic', color: '#e91e8c' }}>Favourite</em>
          <br />Person
        </h1>

        {/* Divider */}
        <div className="flex items-center gap-2 mx-auto my-4" style={{ width: '75%' }}>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #f9a8d4, transparent)' }} />
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#f9a8d4' }} />
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #f9a8d4, transparent)' }} />
        </div>

        {/* Subtitle */}
        <p
          className="text-sm leading-relaxed mb-8 font-light"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: '#9c4b7a',
            letterSpacing: '0.02em',
          }}
        >
          I made something from the heart,<br />
          filled with all the love I have for you.<br />
          Are you ready to feel it?
        </p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="text-white text-[13px] tracking-widest uppercase px-10 py-4 rounded-full border-none cursor-pointer"
          style={{
            background: 'linear-gradient(135deg, #f472b6 0%, #ec4899 60%, #db2777 100%)',
            boxShadow: '0 6px 24px rgba(236,72,153,0.3)',
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '0.15em',
          }}
        >
          Open Your Surprise ✦
        </motion.button>

        {/* Footer note */}
        <p
          className="mt-5 text-sm"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            color: '#d4789e',
            letterSpacing: '0.04em',
          }}
        >
          made with love, just for you ♡
        </p>
      </motion.div>
    </div>
  );
}

