'use client';
import { motion } from 'framer-motion';

export default function StartScreen({ onStart }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, #fff0f5 0%, #fde8f0 40%, #fce4f2 70%, #f9e4fb 100%)' }}
    >
      {/* Decorative Blobs */}
      <div className="absolute -top-20 -left-16 w-80 h-80 rounded-[50%_0_50%_0] opacity-25"
        style={{ background: '#fda4cf' }} />
      <div className="absolute -bottom-10 -right-10 w-52 h-52 rounded-[50%_0_50%_0] opacity-20"
        style={{ background: '#f9a8d4' }} />

      {/* Floating Elements */}
      {['🌸', '✿', '🌷', '✦', '🌸'].map((icon, i) => (
        <motion.span
          key={i}
          className="absolute text-lg pointer-events-none"
          style={{
            left: `${[12, 80, 60, 30, 90][i]}%`,
            top: `${[70, 75, 80, 65, 60][i]}%`,
          }}
          animate={{ y: [-0, -110], opacity: [0, 0.6, 0.4, 0] }}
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

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 0.68, 0, 1.2] }}
        className="relative text-center px-10 py-16 max-w-sm w-[92%] mx-auto"
        style={{
          background: 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(255,180,210,0.45)',
          borderRadius: '32px',
          boxShadow: '0 12px 60px rgba(230,100,160,0.18)',
          marginTop: '40px' // Provides space so ribbon isn't cut by screen edge
        }}
      >
        {/* Ribbon Badge - Fixed Position & Width */}
        <div
          className="absolute left-1/2 -translate-x-1/2 text-white text-[14px] font-black tracking-[0.12em] uppercase px-6 py-2 rounded-full shadow-lg"
          style={{ 
            background: '#f472b6', 
            fontFamily: "'DM Sans', sans-serif",
            top: '-22px', // Sits perfectly on the border
            zIndex: 50,
            whiteSpace: 'nowrap'
          }}
        >
          A surprise just for you
        </div>
          
        {/* Kawaii GIF */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 flex justify-center mt-2"
        >
          <img
            src="./gifs/start.gif"
            alt="kawaii"
            style={{
              width: '130px',
              height: '130px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #f472b6',
              boxShadow: '0 8px 25px rgba(236,72,153,0.3)',
            }}
          />
        </motion.div>

        {/* Headline */}
        <h1
          className="text-5xl font-bold leading-[1.1] mb-5"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#9d0d43',
          }}
        >
          For My <br/>
          <em style={{ fontStyle: 'italic', color: '#e91e8c', fontWeight: '900' }}>Favourite</em>
          <br />Person
        </h1>

        {/* Divider */}
        <div className="flex items-center gap-2 mx-auto my-6" style={{ width: '80%' }}>
          <div className="flex-1 h-[2px]" style={{ background: '#f9a8d4' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#f472b6' }} />
          <div className="flex-1 h-[2px]" style={{ background: '#f9a8d4' }} />
        </div>

        {/* Subtitle */}
        <p
          className="text-lg leading-relaxed mb-10 font-bold"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: '#8a3a65',
          }}
        >
          I made something from the heart,<br />
          filled with all my love.<br />
          Are you ready?
        </p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          whileHover={{ y: -2, scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="text-white text-[16px] font-black tracking-[0.18em] uppercase px-12 py-5 rounded-full border-none cursor-pointer shadow-xl"
          style={{
            background: 'linear-gradient(135deg, #f472b6 0%, #ec4899 60%, #db2777 100%)',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Open Your Surprise ✦
        </motion.button>

        {/* Footer */}
        <p
          className="mt-8 text-lg font-bold"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            color: '#c25a83',
          }}
        >
          made with love, just for you ♡
        </p>
      </motion.div>
    </div>
  );
}