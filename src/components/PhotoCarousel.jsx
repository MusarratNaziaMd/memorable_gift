'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FinalMessage from './FinalMessage';

const MEMORIES = [
  { id: 1, title: "Sun-Kissed Roots", line: "Where love was a veranda and a father's steady hand.", image: "./images/childhood_with_parents.jpeg" },
  { id: 2, title: "The Little Chefs", line: "Messy hands, flour-dusted floors, and sibling mischief.", image: "./images/little_chef.jpeg" },
  { id: 3, title: "Pedals & Promises", line: "The day the world felt big, but you felt brave.", image: "./images/cycle.jpeg" },
  { id: 4, title: "Quiet Chapters", line: "A library corner where our eyes first learned to speak.", image: "./images/first_meet.jpeg" },
  { id: 5, title: "Our Shared Rhythm", line: "Two heartbeats, one pair of earbuds, and zero worries.", image: "./images/music.jpeg" },
  { id: 6, title: "The Tech Squad", line: "Laptops, iced lattes, and five hearts coding the future.", image: "./images/college_friends.jpeg" },
  { id: 7, title: "Lavender Skies", line: "A rooftop sunset that we promised never to forget.", image: "./images/enjoy.jpeg" },
  { id: 8, title: "Framed Memories", line: "Lost in art, but finding every reflection in you.", image: "./images/memory.jpeg" },
  { id: 9, title: "The Final Flight", line: "Tossing our caps to a sky that finally belongs to us.", image: "./images/graduation_day.jpeg" },
  { id: 10, title: "Their Greatest Pride", line: "The degree is mine, but the victory belongs to them.", image: "./images/graduation_with_parents.jpeg" },
  { id: 11, title: "Eternal Horizon", line: "Against the city lights, it’s always been you.", image: "./images/final.jpeg" },
];

export default function PhotoCarousel() {
  const [isRotating, setIsRotating] = useState(false);
  const [showFinalCard, setShowFinalCard] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsRotating(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (showFinalCard) {
    return <FinalMessage message="To Rashmii, In a world full of temporary things, you are my favorite constant. Thank you for being the light in my everyday life. Happy birthday, beautiful. ♡" />;
  }

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden" 
         style={{ perspective: "1200px" }}>
      
      {/* Title Section */}
      <div className="absolute inset-x-0 top-0 flex justify-center z-50 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 40 }}
          transition={{ duration: 1.5 }}
          className="text-center"
        >
          {/* Increased text-xs to text-sm and font-serif to font-bold */}
          <span className="block text-[#ff4d8d] text-sm italic font-bold tracking-[0.3em] uppercase opacity-90">
            A Journey Through
          </span>
          {/* Main heading size preserved but ensured bold across all devices */}
          <h2 className="text-[#5a3e63] text-4xl md:text-7xl font-extrabold tracking-tighter">
            Rashmii&apos;s World
          </h2>
        </motion.div>
      </div>

      <motion.div 
        className="relative flex items-center justify-center z-10 scale-[0.85] md:scale-100"
        style={{ transformStyle: "preserve-3d", marginTop: '40px' }}
        animate={isRotating ? { rotateY: [0, -360] } : { rotateY: 0 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {MEMORIES.map((item, i) => {
          const angle = i * (360 / MEMORIES.length);
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 280 : 450; 

          return (
            <div key={item.id} className="absolute flex items-center justify-center"
                 style={{ transformStyle: "preserve-3d", transform: `rotateY(${angle}deg)` }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.5, z: 0 }}
                animate={{ opacity: 1, scale: 1, z: radius }}
                transition={{ duration: 2, delay: i * 0.1 }}
                className="w-36 h-52 md:w-52 md:h-72 bg-white p-2 rounded-xl shadow-2xl border-[6px] border-white group relative cursor-pointer"
                style={{
                  backfaceVisibility: "hidden",
                }}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover rounded-lg" 
                />

                {/* Always Visible Title - Increased to text-[11px] and extra bold */}
                <div className="absolute bottom-2 left-2 z-20">
                    <p className="bg-white/95 backdrop-blur-sm px-2 py-1 rounded text-[#ff4d8d] font-black text-[11px] uppercase tracking-wider shadow-sm">
                       {item.title}
                     </p>
                </div>

                {/* Hover Memory Line - Increased title to 12px and line text to 13px */}
                <div className="absolute inset-x-0 bottom-0 p-3 z-30 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="bg-white/95 backdrop-blur-md p-3 rounded-lg shadow-xl border border-pink-100">
                    <p className="text-[#ff4d8d] font-black text-[12px] uppercase mb-1">{item.title}</p>
                    <p className="text-[#5a3e63] text-[13px] font-semibold italic leading-snug">&ldquo;{item.line}&rdquo;</p>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Button - Increased text size to 14px and padding for better mobile interaction */}
      <div className="absolute bottom-10 inset-x-0 flex justify-center z-[60]">
        <AnimatePresence>
          {isRotating && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFinalCard(true)}
              className="px-10 py-4 bg-white/95 backdrop-blur-md border-2 border-[#ff85a2] text-[#ff4d8d] font-black rounded-full shadow-lg uppercase tracking-widest text-sm"
            >
              See My Message 💌
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}