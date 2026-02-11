'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const CookieHero = () => {
  return (
    <section className="relative min-h-[90vh] w-full flex flex-col items-center justify-center bg-[#050505] overflow-hidden pt-20">
      {/* 1. Dark Cinematic Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-transparent to-[#050505] z-10" />
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.6, scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img 
            src="/Dubai Hero Black.jpg" 
            alt="Cinematic Background" 
            className="w-full h-full object-cover blur-[2px] opacity-40"
          />
        </motion.div>
      </div>

      {/* 2. Floating Main Content (Cookie & Text Overlap) */}
      <div className="relative z-20 flex flex-col items-center justify-center w-full max-w-6xl pointer-events-none">
        
        {/* DUBAI CRUNCH Typography - Premium Gold & White */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex flex-col items-center justify-center pt-28"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-[#D4AF37] text-[10px] md:text-[13px] font-black tracking-[1em] uppercase mb-12 drop-shadow-sm"
          >
            Artisan Luxury Selection
          </motion.span>
          <h1 className="text-8xl md:text-[13rem] font-black tracking-[-0.04em] leading-[0.75] italic drop-shadow-[0_30px_60px_rgba(0,0,0,0.9)] text-center">
            <span className="bg-gradient-to-b from-[#FFF5E1] via-[#D4AF37] to-[#8C6B2D] bg-clip-text text-transparent">
              DUBAI
            </span>
            <br />
            <span className="text-white not-italic tracking-[0.05em] opacity-95">CRUNCH</span>
          </h1>
        </motion.div>

        {/* Hero Cookie Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-[340px] md:w-[720px] aspect-square flex items-center justify-center drop-shadow-[0_50px_100px_rgba(0,0,0,0.9)]"
        >
          <img 
            src="/dubai-cookie.png" 
            alt="Signature Dubai Cookie" 
            className="relative z-30 w-full h-auto object-contain transform hover:rotate-3 transition-transform duration-1000 ease-out pointer-events-auto"
          />
          {/* Subtle Golden Ambient Aura */}
          <div className="absolute inset-0 bg-[#D4AF37]/5 blur-[120px] rounded-full -z-10" />
          
          {/* Subtle Golden Swirls */}
          <div className="absolute inset-x-[-20%] inset-y-[-20%] border-[2px] border-amber-600/10 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-x-[-40%] inset-y-[-40%] border-[1px] border-amber-600/5 rounded-full animate-[spin_35s_linear_infinite_reverse]" />
        </motion.div>

        {/* Hero Footer Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-[13px] md:text-[15px] max-w-lg mx-auto font-medium leading-relaxed tracking-wider">
            Where artisan craftsmanship meets the essence of Dubai. <br />
            Indulge in the ultimate pistachio & kunafa masterpiece.
          </p>
        </motion.div>
      </div>

      {/* Decorative Particles (Simulated) */}
      <div className="absolute inset-0 pointer-events-none z-30">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="absolute rounded-sm bg-white/20 blur-[1px] animate-pulse"
            style={{
              width: Math.random() * 4 + 'px',
              height: Math.random() * 4 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: i * 0.5 + 's'
            }}
          />
        ))}
      </div>
    </section>
  );
};
