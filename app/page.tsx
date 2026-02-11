import React from 'react';
import { CookieHero } from '../components/CookieHero';
import { CookieProducts } from '../components/CookieProducts';
import { getProducts } from '../src/lib/notion';

export const dynamic = 'force-dynamic';

export default async function DubaiCookiePage() {
  const products = await getProducts();

  return (
    <main className="bg-white min-h-screen text-[#111] selection:bg-amber-100 selection:text-amber-900 font-sans overflow-x-hidden">
      <div className="mx-auto w-full">
        <CookieHero />
        
        {/* Product Grid Section */}
        <section className="bg-white min-h-screen">
          {products && products.length > 0 ? (
            <CookieProducts products={products} />
          ) : (
            <div className="py-40 text-center">
              <p className="text-black/20 font-black uppercase tracking-[0.5em] text-xs">Waiting for luxury connection...</p>
            </div>
          )}
        </section>
      </div>
      
      <footer className="py-24 px-10 bg-[#0A0A0A] text-white border-t border-white/[0.05]">
        <div className="max-w-[1400px] mx-auto text-center space-y-12">
           <div className="flex flex-col items-center gap-6">
              <div className="w-10 h-10 border border-white/20 rotate-45 flex items-center justify-center">
                 <div className="w-1.5 h-1.5 bg-white rounded-full scale-110" />
              </div>
              <h2 className="text-xl font-black tracking-[0.6em] uppercase">JOA DUBAI</h2>
           </div>
           
           <div className="flex flex-wrap justify-center gap-12 text-[10px] font-black tracking-[0.4em] uppercase opacity-40">
              <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Privacy Policy</a>
              <a href="#" className="hover:opacity-100 transition-opacity">General Terms</a>
           </div>

           <p className="text-[10px] font-medium tracking-[0.4em] text-white/20 uppercase">
             © 2026 JOA DUBAI PRESTIGE. ALL RIGHTS RESERVED.
           </p>
        </div>
      </footer>
    </main>
  );
}
