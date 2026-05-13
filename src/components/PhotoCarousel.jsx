'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const MEMORIES = [
  { id: 1,  image: "./images/krishna/a.jpeg" },
  { id: 2,  image: "./images/krishna/f.jpeg" },
  { id: 3,  image: "./images/krishna/g.jpeg" },
  { id: 4,  image: "./images/krishna/h.jpeg" },
  { id: 5,  image: "./images/krishna/i.jpeg" },
  { id: 6,  image: "./images/krishna/j.jpeg" },
  { id: 9,  image:"./images/krishna/k.jpeg" },
  { id: 10, image: "./images/krishna/l.jpeg" },
  { id: 11, image: "./images/krishna/m.jpeg" },
  { id: 12, image: "./images/krishna/n.jpeg" },
];
  
export default function PhotoCarousel({ onComplete }) {
  const [showButton, setShowButton] = useState(false);
  const dragRef = useRef(null);
  const spinRef = useRef(null);
  const stateRef = useRef({ sX: 0, sY: 0, desX: 0, desY: 0, tX: 0, tY: -10 });
  const timerRef = useRef(null);
  const RADIUS = 350;
  const IMG_W = 180;
  const IMG_H = 250;

  // Inject CSS keyframes
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes carousel-spin {
        from { transform: rotateY(0deg); }
        to { transform: rotateY(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => style.remove();
  }, []);

  // Position images on mount
  useEffect(() => {
    const items = spinRef.current?.querySelectorAll('.carousel-item');
    if (items) {
      items.forEach((el, i) => {
        el.style.transform = `rotateY(${i * (360 / MEMORIES.length)}deg) translateZ(${RADIUS}px)`;
        el.style.transition = 'transform 1s';
        el.style.transitionDelay = `${(MEMORIES.length - i) / 4}s`;
      });
    }
  }, []);

  // Auto spin
  useEffect(() => {
    const el = spinRef.current;
    if (el) el.style.animation = 'carousel-spin 40s infinite linear';
  }, []);

  // Show button after delay
  useEffect(() => {
    const t = setTimeout(() => setShowButton(true), 5000);
    return () => clearTimeout(t);
  }, []);

  const applyTransform = useCallback(() => {
    const s = stateRef.current;
    if (dragRef.current) {
      dragRef.current.style.transform = `rotateX(${-s.tY}deg) rotateY(${s.tX}deg)`;
    }
  }, []);

  const playSpin = useCallback((run) => {
    if (spinRef.current) spinRef.current.style.animationPlayState = run ? 'running' : 'paused';
  }, []);

  // Pointer events for drag
  useEffect(() => {
    const el = dragRef.current;
    if (!el) return;

    const onDown = (e) => {
      const s = stateRef.current;
      s.sX = e.clientX;
      s.sY = e.clientY;
      clearInterval(el._timer);
      playSpin(false);
    };

    const onMove = (e) => {
      const s = stateRef.current;
      if (!s.sX && s.sX !== 0) return;
      const dx = e.clientX - s.sX;
      const dy = e.clientY - s.sY;
      s.desX = dx;
      s.desY = dy;
      s.tX += dx * 0.1;
      s.tY += dy * 0.1;
      if (s.tY > 180) s.tY = 180;
      if (s.tY < 0) s.tY = 0;
      applyTransform();
      s.sX = e.clientX;
      s.sY = e.clientY;
    };

    const onUp = () => {
      const s = stateRef.current;
      s.sX = null;
      el._timer = setInterval(() => {
        s.desX *= 0.95;
        s.desY *= 0.95;
        s.tX += s.desX * 0.1;
        s.tY += s.desY * 0.1;
        if (s.tY > 180) s.tY = 180;
        if (s.tY < 0) s.tY = 0;
        applyTransform();
        if (Math.abs(s.desX) < 0.5 && Math.abs(s.desY) < 0.5) {
          clearInterval(el._timer);
          playSpin(true);
        }
      }, 17);
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [applyTransform, playSpin]);

  return (
    <div
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
      style={{
        perspective: 1000, transformStyle: 'preserve-3d',
        background: 'linear-gradient(160deg,#FFF0F5 0%,#FFE4EC 45%,#FADADD 100%)',
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
        className="absolute top-[8%] left-1/2 -translate-x-1/2 z-50 whitespace-nowrap pointer-events-none"
        style={{
          fontFamily: "'Pacifico', cursive",
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          color: '#db2777',
          textShadow: '0 4px 25px rgba(219,39,119,0.25), 0 0 60px rgba(219,39,119,0.1)',
        }}
      >
        Happy Birthday, Krishna ♡
      </motion.p>
      <div
        ref={dragRef}
        className="relative flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-10deg)', zIndex: 100 }}
      >
        <div
          ref={spinRef}
          className="relative"
          style={{ transformStyle: 'preserve-3d', width: IMG_W, height: IMG_H }}
        >
          {MEMORIES.map((item, i) => (
            <div
              key={item.id}
              className="carousel-item"
              style={{
                position: 'absolute',
                width: IMG_W, height: IMG_H,
                transformStyle: 'preserve-3d',
                left: -IMG_W / 2, top: -IMG_H / 2,
              }}
            >
              {item.isVideo ? (
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: '100%', height: '100%',
                    background: 'linear-gradient(135deg,#db2777,#ec4899)',
                    borderRadius: '30px 30px 0 0',
                    border: '4px solid #fff',
                    boxShadow: '0 0 8px #fff',
                    WebkitBoxReflect: 'below 10px linear-gradient(transparent,transparent,#0005)',
                  }}
                >
                  <div className="text-center">
                    <span className="text-2xl">▶️</span>
                    <span className="block text-white text-[8px] font-black uppercase mt-1">Play</span>
                  </div>
                </div>
              ) : (
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    borderRadius: '30px 30px 0 0',
                    border: '4px solid #fff',
                    boxShadow: '0 0 8px #fff, rgba(0,0,0,0.17) 1px 4px 7px, rgba(0,0,0,0.24) 1px 3px 6px',
                    WebkitBoxReflect: 'below 10px linear-gradient(transparent,transparent,#0005)',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Message button */}
      {showButton && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            confetti({ particleCount: 200, spread: 100, colors: ['#fff', '#db2777', '#f472b6', '#ec4899'] });
            setTimeout(() => onComplete(), 500);
          }}
          className="absolute z-50 cursor-pointer"
          style={{
            background: 'linear-gradient(135deg,#db2777,#ec4899)',
            color: 'white',
            border: '3px solid rgba(255,255,255,0.6)',
            borderRadius: 40,
            padding: '14px 36px',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            boxShadow: '0 8px 30px rgba(219,39,119,0.3)',
            bottom: '12%',
            left: '50%',
            transform: 'translateX(-50%)',
            whiteSpace: 'nowrap',
          }}
        >
          See My Message 💌
        </motion.button>
      )}
    </div>
  );
}
