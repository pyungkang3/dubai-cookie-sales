'use client';

import React from 'react';
import { Home, LayoutGrid, ClipboardList } from 'lucide-react';
import { motion } from 'framer-motion';

export const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] px-6 pb-6 pointer-events-none">
      <div className="max-w-md mx-auto h-16 glass-card rounded-full pointer-events-auto flex items-center justify-around px-2 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        <NavButton icon={<Home size={22} />} label="홈" active />
        <NavButton icon={<LayoutGrid size={22} />} label="라인업" />
        <NavButton icon={<ClipboardList size={22} />} label="내 주문" />
      </div>
    </div>
  );
};

const NavButton = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <button className={`flex flex-col items-center justify-center gap-1 transition-all ${active ? 'text-[#4ade80]' : 'text-white/30 hover:text-white/60'}`}>
    {icon}
    <span className="text-[9px] font-bold uppercase tracking-widest">{label}</span>
    {active && (
      <motion.div 
        layoutId="nav-dot"
        className="w-1 h-1 bg-[#4ade80] rounded-full mt-0.5"
      />
    )}
  </button>
);
