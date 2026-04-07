/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'motion/react';
import { Heart, Sparkles, Star, Flower, Leaf } from 'lucide-react';

// --- Components ---

const NatureParticle = ({ x, delay, duration, size, type }: { key?: string | number, x: number, delay: number, duration: number, size: number, type: 'flower' | 'leaf' }) => {
  const Icon = type === 'flower' ? Flower : Leaf;
  const color = type === 'flower' ? 'text-pink-300/30' : 'text-green-300/20';
  
  return (
    <motion.div
      initial={{ y: -100, x, rotate: 0, opacity: 0 }}
      animate={{ 
        y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
        x: x + (Math.random() - 0.5) * 200,
        rotate: 360,
        opacity: [0, 1, 1, 0]
      }}
      transition={{ 
        duration, 
        delay, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      className={`absolute pointer-events-none ${color} will-change-transform`}
    >
      <Icon size={size} strokeWidth={1} />
    </motion.div>
  );
};

const CakeWithCandles = () => (
  <div className="relative w-32 h-32 flex items-end justify-center mb-8 will-change-transform">
    {/* Candles */}
    <div className="absolute -top-4 flex gap-3 z-10">
      {[1, 2, 3].map((i) => (
        <div key={i} className="relative flex flex-col items-center">
          {/* Flame Container */}
          <div className="relative w-3 h-5 flex items-center justify-center">
            {/* Outer Flame */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 0.9, 1.2, 1],
                y: [0, -1, 0.5, -2, 0],
                x: [0, 1, -1, 0.5, 0],
                opacity: [0.8, 1, 0.9, 1, 0.8],
                skewX: [0, 5, -5, 2, 0]
              }}
              transition={{ 
                duration: 0.6 + Math.random() * 0.4, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute w-3 h-5 bg-orange-500 rounded-full blur-[1px] shadow-[0_0_12px_#fb923c] will-change-transform"
            />
            {/* Inner Flame (Hotter Core) */}
            <motion.div
              animate={{ 
                scale: [1, 1.2, 0.8, 1.1, 1],
                y: [0, -0.5, 0.2, -1, 0],
                opacity: [0.9, 1, 0.8, 1, 0.9]
              }}
              transition={{ 
                duration: 0.4 + Math.random() * 0.3, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute w-1.5 h-3 bg-yellow-200 rounded-full blur-[0.5px] will-change-transform"
            />
          </div>
          {/* Candle Stick */}
          <div className="w-1.5 h-6 bg-pink-200 rounded-t-sm" />
        </div>
      ))}
    </div>
    
    {/* Cake Layers */}
    <div className="relative w-full flex flex-col items-center">
      {/* Top Layer */}
      <div className="w-24 h-10 bg-pink-400 rounded-t-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-pink-300/50" />
        <div className="absolute bottom-0 left-0 w-full h-3 flex gap-1 px-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="w-full h-full bg-white/20 rounded-full" />
          ))}
        </div>
      </div>
      {/* Bottom Layer */}
      <div className="w-32 h-14 bg-pink-500 rounded-t-lg shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-3 bg-pink-400/50" />
        <div className="absolute bottom-2 left-0 w-full h-4 flex gap-2 px-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="w-full h-full bg-white/10 rounded-lg" />
          ))}
        </div>
      </div>
      {/* Plate */}
      <div className="w-40 h-2 bg-white/20 rounded-full blur-[0.5px]" />
    </div>
  </div>
);

interface ParticleProps {
  key?: number | string;
  x: number;
  y: number;
  color: string;
  size: number;
  delay: number;
}

const Particle = ({ x, y, color, size, delay }: ParticleProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, x, y }}
    animate={{ 
      opacity: [0, 1, 0], 
      scale: [0, 1, 0.5],
      y: y - 200,
      x: x + (Math.random() - 0.5) * 100
    }}
    transition={{ duration: 3 + Math.random() * 2, delay, repeat: Infinity, ease: "easeOut" }}
    className="absolute pointer-events-none rounded-full will-change-transform"
    style={{ backgroundColor: color, width: size, height: size }}
  />
);

interface HeartParticleProps {
  key?: number | string;
  x: number;
  y: number;
  delay: number;
}

const HeartParticle = ({ x, y, delay }: HeartParticleProps) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, x, y }}
    animate={{ 
      opacity: [0, 1, 0], 
      scale: [0, 1.5, 1],
      y: y - 400,
      x: x + (Math.random() - 0.5) * 200,
      rotate: (Math.random() - 0.5) * 90
    }}
    transition={{ duration: 4, delay, ease: "easeOut" }}
    className="absolute pointer-events-none text-pink-400 will-change-transform"
  >
    <Heart fill="currentColor" size={20 + Math.random() * 20} />
  </motion.div>
);

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [hearts, setHearts] = useState<{ id: number, x: number, y: number }[]>([]);
  
  // High-refresh rate smooth mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX - innerWidth / 2) / 25;
    const y = (clientY - innerHeight / 2) / 25;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleInteraction = () => {
    setShowSurprise(true);
    
    // Add hearts
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 50
    }));
    setHearts(prev => [...prev, ...newHearts]);
    
    // Cleanup hearts
    setTimeout(() => {
      setHearts(prev => prev.filter(h => !newHearts.find(nh => nh.id === h.id)));
    }, 5000);
  };

  if (loading) {
    return (
      <AnimatePresence>
        <motion.div 
          key="intro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 bg-[#0f0c29] flex flex-col items-center justify-center z-50"
        >
          <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.8, filter: "blur(10px) drop-shadow(0 0 0px #ff75c3)" }}
            animate={{ 
              y: 0, 
              opacity: 1, 
              scale: 1, 
              filter: ["blur(0px) drop-shadow(0 0 0px #ff75c3)", "blur(0px) drop-shadow(0 0 30px #ff75c3)", "blur(0px) drop-shadow(0 0 15px #ff75c3)"]
            }}
            transition={{ 
              delay: 0.5, 
              duration: 2, 
              type: "spring",
              damping: 20,
              stiffness: 80,
              filter: { duration: 3, repeat: Infinity, repeatType: "reverse" }
            }}
            className="relative"
          >
            <div className="absolute inset-0 bg-pink-500/20 blur-3xl rounded-full -z-10 animate-pulse" />
            <CakeWithCandles />
          </motion.div>
          
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 150, opacity: 1 }}
            transition={{ delay: 1, duration: 1.5 }}
            className="h-[1px] bg-gradient-to-r from-transparent via-pink-500 to-transparent mt-4"
          />
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-6 text-pink-200 font-light tracking-[0.4em] uppercase text-[10px] italic"
          >
            O momento chegou...
          </motion.p>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full bg-animate overflow-hidden flex items-center justify-center p-4 md:p-8"
    >
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] animate-[breathing_8s_infinite] will-change-[opacity,transform]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-[breathing_10s_infinite_reverse] will-change-[opacity,transform]" />

      {/* Nature Particles (Flowers and Leaves) */}
      {Array.from({ length: 15 }).map((_, i) => (
        <NatureParticle 
          key={`nature-${i}`}
          x={Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)}
          delay={Math.random() * 10}
          duration={15 + Math.random() * 10}
          size={16 + Math.random() * 12}
          type={i % 2 === 0 ? 'flower' : 'leaf'}
        />
      ))}

      {/* Floating Particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <Particle 
          key={i} 
          x={Math.random() * window.innerWidth} 
          y={window.innerHeight + 100} 
          color={i % 2 === 0 ? "#ff75c3" : "#8f00ff"}
          size={Math.random() * 6 + 2}
          delay={Math.random() * 5}
        />
      ))}

      {/* Heart Particles from Interaction */}
      {hearts.map(heart => (
        <HeartParticle key={heart.id} x={heart.x} y={heart.y} delay={0} />
      ))}

      {/* Main Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ 
          opacity: 1, 
          y: 0, 
          scale: 1,
          rotateX: smoothMouseY,
          rotateY: smoothMouseX
        }}
        transition={{ 
          type: "spring",
          damping: 25,
          stiffness: 120,
          opacity: { duration: 0.8 }
        }}
        style={{ perspective: 1000 }}
        className="relative z-10 w-full max-w-2xl glass rounded-3xl p-8 md:p-12 flex flex-col items-center text-center will-change-transform"
      >
        {/* Animated Cake with Candles */}
        <motion.div
          animate={{ 
            y: [0, -5, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="will-change-transform"
        >
          <CakeWithCandles />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.2 }}
          className="text-4xl md:text-6xl font-display font-bold mb-6 text-shine"
        >
          Feliz aniversário Carol!
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-lg md:text-xl text-pink-100/80 font-light leading-relaxed mb-8 max-w-lg"
        >
          "Uma menina doce, gentil e cheia de luz. Minha melhor amiga e bem louca kkkkk 
          Eu me inspiro muito em você. Você é simplesmente incrível."
        </motion.p>

        {/* Image Section / "Tab" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-4xl mx-auto p-6 md:p-12 bg-white/5 backdrop-blur-md rounded-[4rem] border border-white/10 mb-16"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.7 }}
            className="relative w-full max-w-[24rem] aspect-square md:max-w-[42rem] glow-border rounded-[3.5rem] overflow-hidden group will-change-transform mx-auto"
          >
            <img 
              src="/carol.png?v=1" 
              alt="Carol" 
              className="w-full h-full object-cover transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </motion.div>

        {/* Interactive Button */}
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(255, 117, 195, 0.6)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleInteraction}
          className="px-10 py-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full font-semibold text-white shadow-lg transition-all duration-300 flex items-center gap-2 group will-change-transform"
        >
          Clique aqui 💛
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
            <Heart size={18} fill="white" />
          </motion.span>
        </motion.button>

        {/* Surprise Message */}
        <AnimatePresence>
          {showSurprise && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", damping: 15, stiffness: 150 }}
              className="mt-8 p-4 bg-white/10 rounded-2xl backdrop-blur-md border border-white/10 will-change-transform"
            >
              <p className="text-pink-200 font-medium italic">
                "Feliz aniversário Carol! Você é muito especial pra mim ❤️"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Footer Decor */}
      <div className="fixed bottom-4 left-6 text-[10px] text-white/20 uppercase tracking-[0.3em] pointer-events-none">
        Feito com amor para Carol • 2026
      </div>
    </div>
  );
}
