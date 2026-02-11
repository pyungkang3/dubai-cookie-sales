'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { OrderModal } from '../src/components/OrderModal';

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export const CookieProducts = ({ products }: { products: Product[] }) => {
  const [modalOpened, setModalOpened] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleOrder = (productName: string) => {
    setSelectedProduct(productName);
    setModalOpened(true);
  };

  return (
    <>
      {/* 1. Refined Navigation Bar (More minimal, less intrusive) */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-black/[0.05] px-6 md:px-12 py-4 flex justify-between items-center">
        <div className="text-black text-xl font-black tracking-[0.3em] uppercase">JOA DUBAI</div>
        <div className="flex items-center gap-8 md:gap-12">
          <a href="#products" className="text-black/40 hover:text-black text-[11px] font-black tracking-widest transition-colors uppercase">Collection</a>
          <button 
            onClick={() => handleOrder(products[0]?.name || '오리지널 피스타치오 두바이')}
            className="bg-black text-white px-8 py-2.5 rounded-full text-[10px] font-black tracking-[0.2em] hover:scale-105 transition-all uppercase"
          >
            Order
          </button>
        </div>
      </nav>

      <section id="products" className="py-32 md:py-48 px-6 md:px-12 bg-[#F3F3F3] pb-64">
        <div className="max-w-[1500px] mx-auto">
          {/* Section Heading - Clean & Accessible */}
          <div className="mb-20 md:mb-32 text-center space-y-4">
             <h2 className="text-3xl md:text-5xl font-black tracking-[0.2em] uppercase text-black">Artisan Selection</h2>
             <div className="w-24 h-1 bg-black mx-auto rounded-full" />
          </div>

          {/* Grid optimized for Side-by-Side Large Display (Matches Ref Image 2) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
            {(products || []).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col bg-white rounded-[40px] overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,0.08)] hover:shadow-[0_50px_100px_-30px_rgba(0,0,0,0.12)] transition-all duration-700"
              >
                {/* Large Dominant Image (Reference Style) */}
                <div className="relative w-full aspect-[4/5] bg-[#EFEFEF]">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    unoptimized={true} 
                  />
                  {/* Subtle Floating Detail Indicator */}
                  <div className="absolute bottom-6 right-6 w-14 h-14 rounded-full border-4 border-white overflow-hidden shadow-xl bg-white/20 backdrop-blur-sm">
                     <Image src={item.image} alt="detail" fill className="object-cover" unoptimized={true} />
                  </div>
                </div>
                
                {/* Information Area - Clean & Spaced */}
                <div className="p-10 md:p-12 flex flex-col items-center text-center space-y-6">
                   <h3 className="text-xl md:text-2xl font-black text-black tracking-[0.1em] uppercase leading-tight">
                     {item.name}
                   </h3>
                   <p className="text-[12px] md:text-[13px] text-black/30 font-bold tracking-[0.2em] uppercase leading-relaxed max-w-xs">
                     {item.description}
                   </p>
                   <div className="pt-4 flex items-center justify-center gap-2">
                      <span className="text-xs font-black text-black/20 uppercase tracking-widest line-through">₩ {(item.price + 2000).toLocaleString()}</span>
                      <span className="text-xl md:text-2xl font-black text-black tracking-tighter">
                        ₩ {item.price.toLocaleString()}원
                      </span>
                   </div>

                   {/* Accessible Order Now Button */}
                   <button 
                     onClick={() => handleOrder(item.name)}
                     className="mt-6 w-full bg-[#A38A4E] hover:bg-black text-white py-5 md:py-6 rounded-2xl text-[12px] font-black tracking-[0.3em] uppercase shadow-lg shadow-[#A38A4E]/20 transition-all duration-500 active:scale-95"
                   >
                     ORDER NOW
                   </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <OrderModal 
          opened={modalOpened} 
          onClose={() => setModalOpened(false)} 
          initialProduct={selectedProduct} 
        />
      </section>
    </>
  );
};
