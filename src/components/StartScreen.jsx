'use client';
import { motion } from 'framer-motion';

const FLOATING_ICONS = ['💗', '✨', '🌸', '💕', '🦋', '🌟'];

export default function StartScreen({ onStart }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-x-hidden"
      style={{ background: 'linear-gradient(135deg, #FFF0F5 0%, #FFE4EC 40%, #FADADD 70%, #FFF5F7 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-20 -left-16 w-80 h-80 rounded-full opacity-15 pointer-events-none"
        style={{ background: '#db2777', filter: 'blur(80px)' }} />
      <div className="absolute -bottom-10 -right-10 w-52 h-52 rounded-full opacity-20 pointer-events-none"
        style={{ background: '#ec4899', filter: 'blur(60px)' }} />

      {/* Floating elements */}
      {FLOATING_ICONS.map((icon, i) => (
        <motion.span
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${[12, 80, 60, 30, 90, 50][i]}%`,
            top: `${[70, 75, 80, 65, 60, 85][i]}%`,
            fontSize: `${[20, 16, 22, 18, 14, 20][i]}px`,
          }}
          animate={{ y: [0, -120, 0], opacity: [0, 0.55, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: [0, 1.5, 3, 4.5, 2, 5][i], ease: 'easeInOut' }}
        >
          {icon}
        </motion.span>
      ))}

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 0.68, 0, 1.2] }}
        className="relative text-center px-8 py-10 max-w-sm w-[92%] mx-auto"
        style={{
          background: 'rgba(255, 242, 248,0.88)',
          backdropFilter: 'blur(20px)',
          border: '2px solid rgba(236, 72, 153,0.3)',
          borderRadius: '32px',
          boxShadow: '0 12px 60px rgba(219, 39, 119,0.15)',
          marginTop: '10px',
        }}
      >
        {/* Ribbon Badge */}
        <div
          className="absolute left-1/2 -translate-x-1/2 text-white text-[14px] font-black tracking-[0.12em] uppercase px-6 py-2 rounded-full shadow-lg"
          style={{ 
            background: 'linear-gradient(135deg, #db2777, #ec4899)',
            fontFamily: "'DM Sans', sans-serif",
            top: '-22px',
            zIndex: 50,
            whiteSpace: 'nowrap',
          }}
        >
          A surprise just for you
        </div>
          
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 0.68, 0, 1.2] }}
          className="mb-4 flex justify-center mt-2"
          whileHover={{ scale: 1.05 }}
        >
          <motion.div
            animate={{ boxShadow: ['0 8px 25px rgba(219,39,119,0.3)', '0 8px 35px rgba(219,39,119,0.5)', '0 8px 25px rgba(219,39,119,0.3)'] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            style={{
              borderRadius: '50%',
              padding: 4,
            }}
          >
            <img
              src="./images/krishna/o.jpeg"
              alt="memory"
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '4px solid #db2777',
              }}
            />
          </motion.div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl font-bold leading-[1.1] mb-3"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#1f0a12',
          }}
        >
          To an <br/>
          <em style={{ fontStyle: 'italic', color: '#db2777', fontWeight: '900' }}>Amazing</em>
          <br />Soul
        </motion.h1>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex items-center gap-2 mx-auto my-4" style={{ width: '80%', transformOrigin: 'center' }}>
          <div className="flex-1 h-[1.5px]" style={{ background: 'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
          <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#db2777' }} />
          <div className="flex-1 h-[1.5px]" style={{ background: 'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="text-base leading-relaxed mb-6 font-bold"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: '#8c5c72',
          }}
        >
          Made this from the heart,<br />
            just for you.<br />
          Are you ready to explore?
        </motion.p>

        {/* CTA Button */}
        <motion.button
          onClick={onStart}
          initial={{ opacity: 0, y: 15, boxShadow: '0 8px 25px rgba(219,39,119,0.2)' }}
          animate={{
            opacity: 1,
            y: 0,
            boxShadow: ['0 8px 25px rgba(219,39,119,0.2)', '0 12px 35px rgba(219,39,119,0.4)', '0 8px 25px rgba(219,39,119,0.2)'],
          }}
          transition={{
            default: { duration: 2.5, ease: 'easeInOut', repeat: Infinity },
            opacity: { duration: 0.5, delay: 0.65, repeat: 0 },
            y: { duration: 0.5, delay: 0.65, repeat: 0 },
          }}
          whileHover={{ y: -2, scale: 1.04, boxShadow: '0 16px 40px rgba(219,39,119,0.35)' }}
          whileTap={{ scale: 0.96 }}
          className="text-white text-[14px] font-black tracking-[0.18em] uppercase px-10 py-4 rounded-full border-none cursor-pointer shadow-xl"
          style={{
            background: 'linear-gradient(135deg, #db2777 0%, #ec4899 60%, #be185d 100%)',
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          Open Your Surprise ✦
        </motion.button>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          className="mt-6 text-base font-bold"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: 'italic',
            color: '#8c5c72',
          }}
        >
          made with love, just for you ♡
        </motion.p>
      </motion.div>
    </div>
  );
}