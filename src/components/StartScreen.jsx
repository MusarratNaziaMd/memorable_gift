         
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
          className="absolute -top-4 left-1/2 -translate-x-1/2 text-white text-[13px] font-bold tracking-[0.2em] uppercase px-6 py-1.5 rounded-full shadow-md"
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
            className="text-4xl md:text-5xl font-bold leading-[1.15] mb-4" // Increased weight and mobile spacing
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
          className="text-base md:text-lg leading-relaxed mb-8 font-medium" // Text-base is much better for mobile eyes
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: '#8a3a65', // Darkened slightly for better contrast on mobile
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
          // className="text-white text-[13px] tracking-widest uppercase px-10 py-4 rounded-full border-none cursor-pointer"
          className="text-white text-[15px] md:text-[16px] font-bold tracking-widest uppercase px-8 py-4 rounded-full border-none cursor-pointer" // Increased size and weight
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
          
          className="mt-6 text-base" // Increased to 16px (text-base)
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            fontWeight: '600', // Made semi-bold so the italic text doesn't look "thin"
            color: '#c25a83', // Darkened for readability
            letterSpacing: '0.04em',
          }}
        >
          made with love, just for you ♡
        </p>
      </motion.div>
    </div>
  );
}

