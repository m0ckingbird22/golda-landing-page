"use client";

import { useEffect, useRef, useState } from "react";
import { DrinkVariant } from "@/lib/drinks";

const reviews = [
  { name: "Sarah M.", rating: 5, text: "Genuinely the best-tasting functional coffee I've ever had. Rich, smooth, and no crash." },
  { name: "James K.", rating: 5, text: "Finally, a coffee that gives me clean energy. The adaptogens make a noticeable difference in my focus." },
  { name: "Emily R.", rating: 4, text: "Love the taste and the concept. Would love to see more roast options! This one is my favorite." },
  { name: "Michael T.", rating: 5, text: "Replaced my daily espresso with this and I don't miss it at all. Better taste, better ingredients." },
  { name: "Ava L.", rating: 5, text: "The packaging is beautiful and the taste is even better. Functional but still feels premium." },
  { name: "David W.", rating: 4, text: "Great product. The balance is perfect — not too bitter, not too light. Smooth energy for hours." },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < n ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" className="text-yellow-500">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsSection({ drink }: { drink: DrinkVariant }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) ob.observe(ref.current);
    return () => ob.disconnect();
  }, []);

  return (
    <section id="reviews" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className={`text-xs tracking-[0.3em] uppercase mb-4 transition-all duration-700 ${vis ? "opacity-100" : "opacity-0"}`} style={{ color: drink.accentColor }}>What People Say</p>
          <h2 className={`text-3xl md:text-5xl font-bold tracking-tight transition-all duration-700 delay-100 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}`}>Reviews & Social Proof</h2>
          <div className={`flex items-center justify-center gap-3 mt-6 transition-all duration-700 delay-200 ${vis ? "opacity-100" : "opacity-0"}`}>
            <Stars n={5} />
            <span className="text-sm text-zinc-400">4.8 average from 2,400+ reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={r.name} className={`p-6 rounded-xl border border-zinc-800 bg-zinc-900/30 transition-all duration-500 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${300 + i * 100}ms` }}>
              <Stars n={r.rating} />
              <p className="text-sm text-zinc-300 leading-relaxed mt-4 mb-4">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ backgroundColor: `${drink.accentColor}20`, color: drink.accentColor }}>{r.name[0]}</div>
                <span className="text-sm font-medium">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
