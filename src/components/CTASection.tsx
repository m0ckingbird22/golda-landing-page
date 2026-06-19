"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

export default function CTASection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.15 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="contact" ref={ref} className="relative py-32 md:py-40 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at center, ${drink.accentColor}10 0%, transparent 70%)` }} />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className={`text-xs tracking-[0.3em] uppercase mb-6 transition-all duration-700 ${vis ? "opacity-100" : "opacity-0"}`} style={{ color: drink.accentColor }}>Ready to Try?</p>
        <h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          Taste the<br /><span style={{ color: drink.accentColor }}>Difference</span>
        </h2>
        <p className={`text-zinc-400 max-w-lg mx-auto mb-10 leading-relaxed transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          Join thousands who have switched to a better coffee. Your body will thank you, and your taste buds won&apos;t know the difference.
        </p>
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          <button className="px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium text-black bg-white transition-all duration-300 hover:scale-105">Shop Now</button>
          <button className="px-8 py-4 text-sm tracking-[0.15em] uppercase font-medium border border-zinc-700 text-zinc-300 hover:border-white hover:text-white transition-all duration-300">Find in Store</button>
        </div>
        <div className={`grid grid-cols-3 gap-8 mt-20 pt-10 border-t border-zinc-800 transition-all duration-700 delay-500 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          <div><p className="text-2xl md:text-3xl font-bold">1M+</p><p className="text-xs text-zinc-500 tracking-wider uppercase mt-1">Cups Sold</p></div>
          <div><p className="text-2xl md:text-3xl font-bold">4.8</p><p className="text-xs text-zinc-500 tracking-wider uppercase mt-1">Avg Rating</p></div>
          <div><p className="text-2xl md:text-3xl font-bold">50K+</p><p className="text-xs text-zinc-500 tracking-wider uppercase mt-1">Happy Customers</p></div>
        </div>
      </div>
    </section>
  );
}
