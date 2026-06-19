"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

const faqs = [
  { q: "What makes Golda different from regular coffee?", a: "Golda combines the classic taste you love with adaptogens, prebiotics, and natural botanicals. It gives you sustained energy without the crash while supporting your overall wellness." },
  { q: "How much caffeine is in each serving?", a: "Each serving contains approximately 120mg of naturally occurring caffeine from premium Arabica beans — enough for a clean energy boost, thanks to added L-Theanine." },
  { q: "What are adaptogens?", a: "Adaptogens are natural herbs and mushrooms that help your body respond to stress, fatigue, and anxiety. They promote balance and help you stay focused." },
  { q: "Is Golda suitable for dietary restrictions?", a: "Yes! Golda is dairy-free, gluten-free, and vegan-friendly. We use only clean, plant-based ingredients." },
  { q: "Where can I buy Golda?", a: "Golda is available at select coffee shops, health food stores, and online through our website." },
  { q: "How should I prepare Golda?", a: "Enjoy it hot, iced, or blended. For the best experience, brew at 200°F and steep for 4-5 minutes." },
];

export default function FAQSection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="faq" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-black">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-xs tracking-[0.3em] uppercase mb-4 transition-all duration-700 ${vis ? "opacity-100" : "opacity-0"}`} style={{ color: drink.accentColor }}>Got Questions?</p>
          <h2 className={`text-3xl md:text-5xl font-bold tracking-tight transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>Frequently Asked</h2>
        </div>
        <div className={`space-y-3 transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>
          {faqs.map((f, i) => (
            <div key={i} className="border border-zinc-800 rounded-lg overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left hover:bg-zinc-900/50 transition-colors">
                <span className="text-sm font-medium pr-4">{f.q}</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`shrink-0 transition-transform duration-300 text-zinc-500 ${open === i ? "rotate-180" : ""}`}>
                  <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? "max-h-40" : "max-h-0"}`}>
                <p className="px-5 pb-5 text-sm text-zinc-400 leading-relaxed">{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
