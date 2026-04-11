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
    <div style={{ display:'flex', alignItems:'center', gap:'8px', width:'80%', margin:'10px auto' }}>
      <div style={{ flex:1, height:'1px', background:'linear-gradient(90deg,transparent,#f9a8d4,transparent)' }} />
      <div style={{ width:'5px', height:'5px', borderRadius:'50%', background:'#f472b6' }} />
      <div style={{ flex:1, height:'1px', background:'linear-gradient(90deg,transparent,#f9a8d4,transparent)' }} />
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
          from { transform: scale(0.9) translateY(0); opacity: 0.8; }
          to   { transform: scale(1.1) translateY(-5px); opacity: 1; }
        }
        .hh-pink { font-size: 38px; display: inline-block; animation: bh2 0.8s ease-in-out infinite alternate; }
        .main-font { font-family: 'Cormorant Garamond', serif; }
        .sub-font  { font-family: 'DM Sans', sans-serif; }
      `}</style>

      <div style={{ position:'relative', width:'420px', maxWidth:'95vw', height:'500px', perspective:'2000px' }}>

        {/* ── INSIDE panels ── */}
        <div style={{
          position:'absolute', inset:0, display:'flex', borderRadius:'20px',
          background:'#ffffff',
          boxShadow:'0 20px 60px rgba(0,0,0,0.12), 0 4px 20px rgba(236,72,153,0.1)',
          overflow:'hidden',
          border:'1px solid rgba(255,180,210,0.35)',
        }}>

          {/* LEFT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#fafafa',
            borderRight:'1px solid rgba(255,180,210,0.25)',
            padding:'30px 16px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
            position:'relative',
          }}>
            <div style={{ position:'absolute', top:'14px', left:'12px', width:'42px', height:'9px', borderRadius:'2px', background:'rgba(244,114,182,0.28)', transform:'rotate(-14deg)' }} />
            <div style={{ position:'absolute', bottom:'14px', right:'12px', width:'42px', height:'9px', borderRadius:'2px', background:'rgba(244,114,182,0.24)', transform:'rotate(10deg)' }} />

            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:0.7 }}>
              <span className="main-font" style={{ fontWeight:'700', color:'#1a0a12', fontSize:'15px', fontStyle:'italic' }}>
                Little things I love about you
              </span>
              <Divider />
              <div style={{ display:'flex', flexDirection:'column', gap:'16px', margin:'18px 0' }}>
                {[
                  { t:'The way you look when you truly laugh', e:'🦋' },
                  { t:'The calm you bring to my loudest days',  e:'🌹' },
                  { t:'Your heart, which is my favorite place', e:'💗' },
                ].map((item) => (
                  <div key={item.t} style={{ display:'flex', alignItems:'flex-start', gap:'8px', textAlign:'left' }}>
                    <span style={{ color:'#f472b6', fontSize:'11px', marginTop:'3px', fontWeight:'900' }}>✦</span>
                    <p className="main-font" style={{ fontWeight:'700', color:'#1a0a12', fontSize:'13px', margin:0, fontStyle:'italic', lineHeight:'1.5' }}>
                      {item.t} <span style={{ fontStyle:'normal' }}>{item.e}</span>
                    </p>
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', gap:'7px', justifyContent:'center', marginTop:'10px' }}>
                {['💝','🌸','✨'].map(e => (
                  <div key={e} style={{ width:'30px', height:'30px', borderRadius:'50%', background:'#fff', border:'1px solid rgba(255,180,210,0.5)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'13px', boxShadow:'0 1px 6px rgba(236,72,153,0.08)' }}>{e}</div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT PANEL */}
          <div style={{
            width:'50%', height:'100%',
            background:'#ffffff',
            padding:'30px 16px',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center',
            position:'relative',
          }}>
            <motion.div initial={{ opacity:0 }} animate={{ opacity: opened ? 1 : 0 }} transition={{ delay:1.0 }}>
              <p className="sub-font" style={{ color:'#db2777', fontSize:'9px', fontWeight:'700', letterSpacing:'0.3em', textTransform:'uppercase', marginBottom:'10px' }}>
                For the girl who has it all
              </p>
              <h2 className="main-font" style={{ fontWeight:'700', color:'#9d0d43', fontSize:'32px', margin:'6px 0', fontStyle:'italic' }}>Rashmii</h2>
              <Divider />
              <p className="main-font" style={{ fontWeight:'700', color:'#1a0a12', fontSize:'14px', lineHeight:'1.85', marginTop:'16px', fontStyle:'italic' }}>
                {message || "In a world full of temporary things, you are my favorite constant. Thank you for being the light in my everyday life. Happy birthday, beautiful. ♡"}
              </p>
              <p className="main-font" style={{ fontStyle:'italic', fontSize:'12px', color:'#b5547a', fontWeight:'600', letterSpacing:'0.04em', marginTop:'14px' }}>
                made with love, just for you ♡
              </p>
            </motion.div>
          </div>

          {/* bouncing hearts */}
          <div style={{ position:'absolute', bottom:'20px', width:'100%', display:'flex', justifyContent:'center', zIndex:50, pointerEvents:'none' }}>
            <AnimatePresence>
              {showHearts && (
                <motion.div initial={{ scale:0, opacity:0, y:30 }} animate={{ scale:1, opacity:1, y:0 }} style={{ display:'flex', gap:'18px' }}>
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
            borderRadius:'20px',
            border:'1px solid rgba(255,180,210,0.4)',
            boxShadow:'0 20px 60px rgba(0,0,0,0.1), 0 4px 20px rgba(236,72,153,0.08)',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
            padding:'40px 32px', textAlign:'center',
          }}>

            <div style={{ background:'#f472b6', color:'#fff', fontSize:'9px', letterSpacing:'0.32em', textTransform:'uppercase', padding:'5px 16px', borderRadius:'99px', fontFamily:"'DM Sans',sans-serif", fontWeight:'700', marginBottom:'18px' }}>
              A surprise just for you
            </div>

            <div style={{ fontSize:'28px', display:'flex', gap:'10px', marginBottom:'16px' }}>
              <span>🍒</span><span>💗</span><span>🎀</span>
            </div>

            <p className="sub-font" style={{ color:'#db2777', fontSize:'10px', fontWeight:'700', letterSpacing:'0.3em', textTransform:'uppercase', marginBottom:'14px' }}>
              A gift from the heart
            </p>

            <h1 className="main-font" style={{ fontWeight:'700', color:'#9d0d43', fontSize:'36px', lineHeight:1.1, fontStyle:'italic', marginBottom:'4px' }}>
              Happy Birthday,<br/>
              <span style={{ color:'#e91e8c', fontSize:'40px' }}>Rashmii</span>
            </h1>

            <Divider />

            <p className="main-font" style={{ fontWeight:'700', color:'#3d0d1f', fontSize:'14px', fontStyle:'italic', margin:'16px 0', lineHeight:'1.7' }}>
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
                padding:'12px 32px', fontWeight:'700', fontSize:'11px',
                cursor:'pointer', letterSpacing:'0.15em', textTransform:'uppercase',
                boxShadow:'0 6px 20px rgba(236,72,153,0.3)',
              }}
            >
              Open ✦
            </motion.button>

            <p className="main-font" style={{ fontStyle:'italic', fontSize:'12px', color:'#b5547a', fontWeight:'600', letterSpacing:'0.04em', marginTop:'14px' }}>
              made with love, just for you ♡
            </p>
          </div>

          <div style={{
            position:'absolute', inset:0, backfaceVisibility:'hidden',
            transform:'rotateY(180deg)',
            background:'#fafafa',
            borderRadius:'20px',
            border:'1px solid rgba(255,180,210,0.3)',
          }} />
        </div>

      </div>
    </div>
  );
}
