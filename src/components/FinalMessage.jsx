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

  const Divider = () => (
    <div style={{ display:'flex', alignItems:'center', gap:'8px', width:'80%', margin:'12px auto' }}>
      <div style={{ flex:1, height:'1.5px', background:'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
      <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#f472b6' }} />
      <div style={{ flex:1, height:'1.5px', background:'linear-gradient(90deg,transparent,#f472b6,transparent)' }} />
    </div>
  );

  return (
    <div style={{
      position:'absolute', inset:0,
      display:'flex', alignItems:'center', justifyContent:'center',
      padding:'20px',
    }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=DM+Sans:wght@500;700&display=swap');
        @keyframes bh2 {
          from { transform: scale(1) translateY(0); opacity: 0.8; }
          to   { transform: scale(1.2) translateY(-8px); opacity: 1; }
        }
        .hh-pink { font-size: 42px; display: inline-block; animation: bh2 0.8s ease-in-out infinite alternate; }
        .main-font { font-family: 'Cormorant Garamond', serif; }
        .sub-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <div style={{ position:'relative', width:'440px', maxWidth:'95vw', height:'550px', perspective:'2000px' }}>

        {/* ── INSIDE panels ── */}
        <div style={{
          position:'absolute', inset:0, display:'flex', borderRadius:'24px',
          background:'#ffffff',
          boxShadow:'0 25px 70px rgba(0,0,0,0.15), 0 5px 25px rgba(236,72,153,0.12)',
          overflow:'hidden',
          border:'1.5px solid rgba(255,180,210,0.4)',
        }}>

          {/* LEFT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#fafafa',
            borderRight:'1px solid rgba(255,180,210,0.3)',
            padding:'30px 20px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
            position:'relative',
          }}>
            <div style={{ position:'absolute', top:'16px', left:'14px', width:'50px', height:'10px', borderRadius:'2px', background:'rgba(244,114,182,0.3)', transform:'rotate(-14deg)' }} />
            
            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:0.7 }}>
              <span className="main-font" style={{ fontWeight:'800', color:'#1a0a12', fontSize:'18px', fontStyle:'italic' }}>
                Things I love
              </span>
              <Divider />
              <div style={{ display:'flex', flexDirection:'column', gap:'18px', margin:'22px 0' }}>
                {[
                  { t:'The way you truly laugh', e:'🦋' },
                  { t:'The calm you bring me',  e:'🌹' },
                  { t:'Your beautiful heart', e:'💗' },
                ].map((item) => (
                  <div key={item.t} style={{ display:'flex', alignItems:'flex-start', gap:'10px', textAlign:'left' }}>
                    <span style={{ color:'#f472b6', fontSize:'13px', marginTop:'4px', fontWeight:'900' }}>✦</span>
                    <p className="main-font" style={{ fontWeight:'700', color:'#1a0a12', fontSize:'15px', margin:0, fontStyle:'italic', lineHeight:'1.4' }}>
                      {item.t} <span style={{ fontStyle:'normal' }}>{item.e}</span>
                    </p>
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:'8px', justifyContent:'center', marginTop:'12px' }}>
                {['💝','🌸','✨'].map(e => (
                  <div key={e} style={{ width:'36px', height:'36px', borderRadius:'50%', background:'#fff', border:'1.5px solid rgba(255,180,210,0.6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'16px', boxShadow:'0 2px 8px rgba(236,72,153,0.1)' }}>{e}</div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#ffffff',
            padding:'30px 20px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
            position:'relative',
          }}>
            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:1.0 }}>
              <p className="sub-font" style={{ color:'#db2777', fontSize:'10px', fontWeight:'800', letterSpacing:'0.25em', textTransform:'uppercase', marginBottom:'12px' }}>
                The light of my life
              </p>
              <h2 className="main-font" style={{ fontWeight:'800', color:'#9d0d43', fontSize:'38px', margin:'8px 0', fontStyle:'italic' }}>Rashmii</h2>
              <Divider />
              <p className="main-font" style={{ fontWeight:'700', color:'#1a0a12', fontSize:'16px', lineHeight:'1.75', marginTop:'20px', fontStyle:'italic' }}>
                {message || "In a world full of temporary things, you are my favorite constant. Thank you for being the light in my everyday life. Happy birthday, beautiful. ♡"}
              </p>
              <p className="main-font" style={{ fontStyle:'italic', fontSize:'13px', color:'#b5547a', fontWeight:'700', letterSpacing:'0.03em', marginTop:'18px' }}>
                made with love ♡
              </p>
            </motion.div>
          </div>

          <div style={{ position:'absolute', bottom:'25px', width:'100%', display:'flex', justifyContent:'center', zIndex:50, pointerEvents:'none' }}>
            <AnimatePresence>
              {showHearts && (
                <motion.div initial={{ scale:0, opacity:0, y:30 }} animate={{ scale:1, opacity:1, y:0 }} style={{ display:'flex', gap:'22px' }}>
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
            borderRadius:'24px',
            border:'1.5px solid rgba(255,180,210,0.5)',
            boxShadow:'0 25px 70px rgba(0,0,0,0.12), 0 5px 25px rgba(236,72,153,0.1)',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            padding:'40px 32px', textAlign:'center',
          }}>

            <div style={{ background:'#f472b6', color:'#fff', fontSize:'11px', letterSpacing:'0.28em', textTransform:'uppercase', padding:'7px 20px', borderRadius:'99px', fontFamily:"'DM Sans',sans-serif", fontWeight:'800', marginBottom:'22px' }}>
              A surprise just for you
            </div>

            <div style={{ fontSize:'34px', display:'flex', gap:'12px', marginBottom:'20px' }}>
              <span>🍒</span><span>💗</span><span>🎀</span>
            </div>

            <p className="sub-font" style={{ color:'#db2777', fontSize:'11px', fontWeight:'800', letterSpacing:'0.3em', textTransform:'uppercase', marginBottom:'16px' }}>
              A gift from the heart
            </p>

            <h1 className="main-font" style={{ fontWeight:'800', color:'#9d0d43', fontSize:'40px', lineHeight:1.1, fontStyle:'italic', marginBottom:'6px' }}>
              Happy Birthday,<br/>
              <span style={{ color:'#e91e8c', fontSize:'48px' }}>Rashmii</span>
            </h1>

            <Divider />

            <p className="main-font" style={{ fontWeight:'800', color:'#3d0d1f', fontSize:'16px', fontStyle:'italic', margin:'20px 0', lineHeight:'1.6' }}>
              Open this little surprise<br/>just for you.
            </p>

            <motion.button
              onClick={e => { e.stopPropagation(); openCard(); }}
              whileHover={{ y:-2, scale:1.04 }}
              whileTap={{ scale:0.96 }}
              className="sub-font"
              style={{
                background:'linear-gradient(135deg, #f472b6, #ec4899, #db2777)',
                color:'white', border:'none', borderRadius:'99px',
                padding:'15px 40px', fontWeight:'800', fontSize:'13px',
                cursor:'pointer', letterSpacing:'0.18em', textTransform:'uppercase',
                boxShadow:'0 8px 25px rgba(236,72,153,0.35)',
              }}
            >
              Open ✦
            </motion.button>

            <p className="main-font" style={{ fontStyle:'italic', fontSize:'13px', color:'#b5547a', fontWeight:'700', letterSpacing:'0.03em', marginTop:'20px' }}>
              made with love, just for you ♡
            </p>
          </div>

          <div style={{
            position:'absolute', inset:0, backfaceVisibility:'hidden',
            transform:'rotateY(180deg)',
            background:'#fafafa',
            borderRadius:'24px',
            border:'1px solid rgba(255,180,210,0.3)',
          }} />
        </div>
      </div>
    </div>
  );
}