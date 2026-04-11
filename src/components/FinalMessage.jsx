'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FinalMessage({ message }) {
  const [opened, setOpened] = useState(false);
  const [showHearts, setShowHearts] = useState(false);
  const coverRef = useRef(null);

  function openCard() {
    if (opened || !coverRef.current) return;
    setOpened(true);
    const el = coverRef.current;
    el.style.transition = 'transform 1.6s cubic-bezier(.4,0,.2,1)';
    el.style.transform = 'rotateY(-180deg)';
    setTimeout(() => setShowHearts(true), 1400);
  }

  const Divider = ({ width = '90%' }) => (
    <div style={{ display:'flex', alignItems:'center', gap:'12px', width: width, margin:'20px auto' }}>
      <div style={{ flex:1, height:'4px', background:'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
      <div style={{ width:'12px', height:'12px', borderRadius:'50%', background:'#f472b6' }} />
      <div style={{ flex:1, height:'4px', background:'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
    </div>
  );

  return (
    <div style={{
      position:'absolute', inset:0,
      display:'flex', alignItems:'center', justifyContent:'center',
      padding:'20px',
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,700;1,700&family=DM+Sans:wght@700;900&display=swap');
        @keyframes bh2 {
          from { transform: scale(1.2) translateY(0); opacity: 0.9; }
          to   { transform: scale(1.4) translateY(-12px); opacity: 1; }
        }
        .hh-pink { font-size: 60px; display: inline-block; animation: bh2 0.8s ease-in-out infinite alternate; }
        .main-font { font-family: 'Cormorant Garamond', serif; }
        .sub-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <div style={{ position:'relative', width:'480px', maxWidth:'95vw', height:'620px', perspective:'3000px' }}>

        {/* ── INSIDE panels ── */}
        <div style={{
          position:'absolute', inset:0, display:'flex', borderRadius:'32px',
          background:'#ffffff',
          boxShadow:'0 35px 90px rgba(0,0,0,0.2), 0 10px 40px rgba(236,72,153,0.2)',
          overflow:'hidden',
          border:'3px solid rgba(255,180,210,0.6)',
        }}>

          {/* LEFT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#fffcfd',
            borderRight:'3px solid rgba(255,180,210,0.3)',
            padding:'40px 25px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
          }}>
            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:0.7 }}>
              <span className="main-font" style={{ fontWeight:'900', color:'#1a0a12', fontSize:'30px', fontStyle:'italic' }}>
                Things I love
              </span>
              <Divider width="100%" />
              <div style={{ display:'flex', flexDirection:'column', gap:'28px', margin:'30px 0' }}>
                {[
                  { t:'The way you truly laugh', e:'🦋' },
                  { t:'The calm you bring me',  e:'🌹' },
                  { t:'Your beautiful heart', e:'💗' },
                ].map((item) => (
                  <div key={item.t} style={{ display:'flex', alignItems:'flex-start', gap:'15px', textAlign:'left' }}>
                    <span style={{ color:'#f472b6', fontSize:'20px', marginTop:'4px', fontWeight:'900' }}>✦</span>
                    <p className="main-font" style={{ fontWeight:'900', color:'#1a0a12', fontSize:'22px', margin:0, fontStyle:'italic', lineHeight:'1.2' }}>
                      {item.t} <span style={{ fontStyle:'normal' }}>{item.e}</span>
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#ffffff',
            padding:'40px 25px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
          }}>
            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:1.0 }}>
              <p className="sub-font" style={{ color:'#db2777', fontSize:'13px', fontWeight:'900', letterSpacing:'0.3em', textTransform:'uppercase', marginBottom:'15px' }}>
                The light of my life
              </p>
              <h2 className="main-font" style={{ fontWeight:'900', color:'#9d0d43', fontSize:'52px', margin:'5px 0', fontStyle:'italic' }}>Rashmii</h2>
              <Divider width="100%" />
              <p className="main-font" style={{ fontWeight:'900', color:'#1a0a12', fontSize:'24px', lineHeight:'1.6', marginTop:'25px', fontStyle:'italic' }}>
                {message || "In a world full of temporary things, you are my favorite constant. Thank you for being the light. ♡"}
              </p>
            </motion.div>
          </div>

          {/* FLOATING HEARTS */}
          <div style={{ position:'absolute', bottom:'40px', width:'100%', display:'flex', justifyContent:'center', zIndex:50, pointerEvents:'none' }}>
            <AnimatePresence>
              {showHearts && (
                <motion.div initial={{ scale:0, opacity:0, y:30 }} animate={{ scale:1, opacity:1, y:0 }} style={{ display:'flex', gap:'35px' }}>
                  <span className="hh-pink">❤️</span>
                  <span className="hh-pink" style={{ animationDelay:'0.2s' }}>❤️</span>
                  <span className="hh-pink" style={{ animationDelay:'0.4s' }}>❤️</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── FRONT COVER ── */}
        <div
          ref={coverRef}
          onClick={openCard}
          style={{
            position:'absolute', inset:0, width:'100%', height:'100%',
            transformOrigin:'left center', transformStyle:'preserve-3d',
            zIndex:100, cursor: opened ? 'default' : 'pointer',
          }}
        >
          <div style={{
            position:'absolute', inset:0, backfaceVisibility:'hidden',
            background:'#ffffff',
            borderRadius:'32px',
            border:'3px solid rgba(255,180,210,0.7)',
            boxShadow:'0 35px 90px rgba(0,0,0,0.18), 0 15px 40px rgba(236,72,153,0.15)',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            padding:'50px 40px', textAlign:'center',
          }}>

            <div style={{ background:'#f472b6', color:'#fff', fontSize:'14px', letterSpacing:'0.35em', textTransform:'uppercase', padding:'12px 30px', borderRadius:'99px', fontFamily:"'DM Sans',sans-serif", fontWeight:'900', marginBottom:'35px' }}>
              A surprise just for you
            </div>

            <div style={{ fontSize:'50px', display:'flex', gap:'20px', marginBottom:'30px' }}>
              <span>🍒</span><span>💗</span><span>🎀</span>
            </div>

            <h1 className="main-font" style={{ fontWeight:'900', color:'#9d0d43', fontSize:'54px', lineHeight:1, fontStyle:'italic', marginBottom:'15px' }}>
              Happy Birthday,<br/>
              <span style={{ color:'#e91e8c', fontSize:'64px' }}>Rashmii</span>
            </h1>

            <Divider width="80%" />

            <p className="main-font" style={{ fontWeight:'900', color:'#3d0d1f', fontSize:'26px', fontStyle:'italic', margin:'30px 0', lineHeight:'1.4' }}>
              Open this little surprise<br/>just for you.
            </p>

            <motion.button
              onClick={e => { e.stopPropagation(); openCard(); }}
              whileHover={{ y:-4, scale:1.06 }}
              whileTap={{ scale:0.94 }}
              className="sub-font"
              style={{
                background: 'linear-gradient(135deg, #f472b6, #ec4899, #db2777)',
                color:'white', border:'none', borderRadius:'99px',
                padding:'25px 65px', fontWeight:'900', fontSize:'18px',
                cursor:'pointer', letterSpacing:'0.25em', textTransform:'uppercase',
                boxShadow:'0 15px 40px rgba(236,72,153,0.45)',
              }}
            >
              Open ✦
            </motion.button>
          </div>

          <div style={{
            position:'absolute', inset:0, backfaceVisibility:'hidden',
            transform:'rotateY(180deg)',
            background:'#fffcfd',
            borderRadius:'32px',
            border:'2px solid rgba(255,180,210,0.3)',
          }} />
        </div>
      </div>
    </div>
  );
}