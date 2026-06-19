"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

const rows = [
  { label: "Total Fat", value: "0g", pct: 0 },
  { label: "Sodium", value: "5mg", pct: 0 },
  { label: "Total Carbohydrate", value: "3g", pct: 1 },
  { label: "Dietary Fiber", value: "2g", pct: 7 },
  { label: "Total Sugars", value: "0g", pct: null as number | null },
  { label: "Protein", value: "1g", pct: 2 },
];

export default function NutritionSection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.15 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="nutrition" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-xs tracking-[0.3em] uppercase mb-4 transition-all duration-700 ${vis ? "opacity-100" : "opacity-0"}`} style={{ color: drink.accentColor }}>Full Transparency</p>
          <h2 className={`text-3xl md:text-5xl font-bold tracking-tight transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>Nutrition Facts</h2>
        </div>

        <div className={`border-2 border-white rounded-xl p-8 md:p-10 transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="border-b-4 border-white pb-2 mb-4">
            <h3 className="text-2xl md:text-3xl font-bold">Nutrition Facts</h3>
            <p className="text-xs text-zinc-400 mt-1">Serving Size: 1 Cup (240ml) | Servings Per Container: 1</p>
          </div>
          <div className="border-b border-zinc-700 pb-2 mb-4">
            <div className="flex justify-between text-sm font-bold"><span>Amount Per Serving</span></div>
            <div className="flex justify-between text-sm font-bold mt-1"><span>Calories</span><span>15</span></div>
          </div>
          <div className="border-b border-zinc-700 pb-2 mb-4">
            <p className="text-right text-xs text-zinc-400 mb-2">% Daily Value*</p>
            {rows.map((r) => (
              <div key={r.label} className="flex justify-between items-center py-1.5 border-b border-zinc-800 last:border-0">
                <span className="text-sm font-medium">{r.label}</span>
                <div className="flex items-center gap-4">
                  <span className="text-sm">{r.value}</span>
                  {r.pct !== null && <span className="text-sm font-bold w-12 text-right">{r.pct}%</span>}
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-zinc-500">* Percent Daily Values are based on a 2,000 calorie diet.</p>
        </div>
      </div>
    </section>
  );
}
