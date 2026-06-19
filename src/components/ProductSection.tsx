"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

export default function ProductSection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.15 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="product" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: drink.accentColor }}>About the Drink</p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            A New Kind of<br /><span style={{ color: drink.accentColor }}>Coffee</span>
          </h2>
          <p className="text-zinc-400 leading-relaxed mb-6">
            Golda is a modern functional coffee brand inspired by classic flavors but made with better ingredients. Each cup is crafted with premium beans, adaptogens, and natural botanicals to fuel your day.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-8">
            We believe coffee can be more than just caffeine. That&apos;s why we&apos;ve reimagined your daily brew with functional ingredients and a whole lot of care.
          </p>
          <div className="flex gap-8">
            <div><p className="text-2xl font-bold">120mg</p><p className="text-xs text-zinc-500 tracking-wider uppercase">Caffeine</p></div>
            <div><p className="text-2xl font-bold">0g</p><p className="text-xs text-zinc-500 tracking-wider uppercase">Sugar</p></div>
            <div><p className="text-2xl font-bold">15</p><p className="text-xs text-zinc-500 tracking-wider uppercase">Calories</p></div>
          </div>
        </div>
        <div className={`transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-zinc-900 to-zinc-950 flex items-center justify-center">
            <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(circle at 30% 70%, ${drink.accentColor}40, transparent 60%)` }} />
            <div className="text-center z-10">
              <p className="text-8xl md:text-9xl font-bold tracking-tighter opacity-10" style={{ color: drink.accentColor }}>{drink.name.charAt(0)}</p>
              <p className="text-lg font-medium tracking-wide mt-4">{drink.name}</p>
              <p className="text-xs text-zinc-500 mt-2 tracking-wider uppercase">Functional Coffee</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
