"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

const items = [
  { name: "Premium Arabica Beans", desc: "Sourced from single-origin farms, roasted to perfection for a rich, smooth flavor." },
  { name: "Adaptogenic Herbs", desc: "Ashwagandha and lion's mane to help your body adapt to stress and boost focus." },
  { name: "Chicory Root Fiber", desc: "Rich in inulin, a powerful prebiotic that supports microbiome diversity and gut health." },
  { name: "L-Theanine", desc: "An amino acid that promotes calm focus and smooths out the caffeine jitters." },
  { name: "Natural Botanicals", desc: "Carefully selected herbs and extracts for authentic, layered flavor profiles." },
  { name: "MCT Oil", desc: "Medium-chain triglycerides for sustained energy and enhanced mental clarity." },
];

export default function IngredientsSection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="ingredients" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-xs tracking-[0.3em] uppercase mb-4 transition-all duration-700 ${vis ? "opacity-100" : "opacity-0"}`} style={{ color: drink.accentColor }}>What&apos;s Inside</p>
          <h2 className={`text-3xl md:text-5xl font-bold tracking-tight transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>Ingredients & Benefits</h2>
          <p className={`text-zinc-400 mt-4 max-w-xl mx-auto transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
            Every cup is crafted with ingredients that are good for you and your body. No compromises.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div
              key={item.name}
              className={`group p-6 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 transition-all duration-500 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className="w-8 h-8 rounded-full mb-4 flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${drink.accentColor}20`, color: drink.accentColor }}>
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
              <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
