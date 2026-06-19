"use client";

import { useEffect, useRef, useCallback } from "react";
import { DrinkVariant, getFrameUrl } from "@/lib/drinks";

interface Props {
  drink: DrinkVariant;
  drinkIndex: number;
  totalDrinks: number;
  onPrev: () => void;
  onNext: () => void;
  isTransitioning: boolean;
}

export default function Hero({ drink, drinkIndex, totalDrinks, onPrev, onNext, isTransitioning }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentRef = useRef(-1);
  const rafRef = useRef(0);

  const draw = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    const frames = framesRef.current;

    // Find nearest loaded frame
    let img: HTMLImageElement | null | undefined = frames[idx];
    let useIdx = idx;
    if (!img || !img.complete || !img.naturalWidth) {
      for (let off = 1; off < drink.frameCount; off++) {
        if (idx - off >= 0) {
          const c = frames[idx - off];
          if (c && c.complete && c.naturalWidth) { img = c; useIdx = idx - off; break; }
        }
        if (idx + off < drink.frameCount) {
          const c = frames[idx + off];
          if (c && c.complete && c.naturalWidth) { img = c; useIdx = idx + off; break; }
        }
      }
    }
    if (!img || !img.complete || !img.naturalWidth || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;

    // Scale by height to fill 100vh, widen proportionally
    const scale = ch / img.naturalHeight;
    const dw = img.naturalWidth * scale;
    const dh = ch;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, 0, dw, dh);
    currentRef.current = useIdx;
  }, [drink.frameCount]);

  // Preload all frames (browser cache shared with page.tsx preloader)
  useEffect(() => {
    const arr: (HTMLImageElement | null)[] = new Array(drink.frameCount).fill(null);
    for (let i = 0; i < drink.frameCount; i++) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = getFrameUrl(drink, i);
      img.onload = () => {
        if (i === 0 && canvasRef.current) {
          canvasRef.current.width = window.innerWidth;
          canvasRef.current.height = window.innerHeight;
          draw(0);
        }
      };
      arr[i] = img;
    }
    framesRef.current = arr;
    return () => { framesRef.current = []; };
  }, [drink, draw]);

  // Scroll → frame mapping
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const top = -el.getBoundingClientRect().top;
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;
      const progress = Math.max(0, Math.min(1, top / range));
      const frame = Math.min(drink.frameCount - 1, Math.floor(progress * drink.frameCount));

      if (frame !== currentRef.current) {
        currentRef.current = frame;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => draw(frame));
      }
    };

    const onResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      if (currentRef.current >= 0) draw(currentRef.current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [drink.frameCount, draw]);

  const idx = String(drinkIndex + 1).padStart(2, "0");

  return (
    <div ref={containerRef} style={{ height: "500vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full bg-black" />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to right, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 40%, transparent 70%)" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 40%)" }} />

        {/* Index */}
        <div className={`absolute top-24 left-6 md:left-12 transition-opacity duration-500 ${isTransitioning ? "opacity-0" : "opacity-100"}`}>
          <span className="text-[120px] md:text-[200px] font-bold leading-none tracking-tighter" style={{ color: "transparent", WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}>
            {idx}
          </span>
        </div>

        {/* Subtitle - top left */}
        <div className={`absolute top-28 left-6 md:left-12 transition-all duration-500 ${isTransitioning ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"}`}>
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: drink.accentColor }}>{drink.subtitle}</p>
        </div>

        {/* Title + description + buttons - bottom left */}
        <div className={`absolute bottom-20 left-6 md:left-12 right-20 md:right-40 max-w-xl transition-all duration-500 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 leading-[0.85]" style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}>{drink.name}</h1>
          <p className="text-sm md:text-base text-zinc-300 leading-relaxed max-w-md mb-6" style={{ textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}>{drink.description}</p>
          <div className="flex gap-4">
            <a href="#product" className="px-6 py-3 text-xs tracking-[0.15em] uppercase font-medium bg-white text-black transition-all duration-300 hover:bg-zinc-200">
              Explore
            </a>
            <a href="#contact" className="px-6 py-3 text-xs tracking-[0.15em] uppercase font-medium text-white border border-white/30 hover:bg-white/10 transition-all duration-300">
              Buy Now
            </a>
          </div>
        </div>

        {/* PREV / NEXT */}
        <div className="absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
          <button onClick={onPrev} className="group flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors">
            <span className="text-[10px] tracking-[0.2em] uppercase">Prev</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="rotate-180 group-hover:-translate-y-0.5 transition-transform">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <div className="w-px h-8 bg-zinc-700" />
          <div className="flex flex-col items-center gap-1">
            {Array.from({ length: totalDrinks }).map((_, i) => (
              <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === drinkIndex ? "bg-white scale-125" : "bg-zinc-700"}`} />
            ))}
          </div>
          <div className="w-px h-8 bg-zinc-700" />
          <button onClick={onNext} className="group flex flex-col items-center gap-2 text-zinc-500 hover:text-white transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="group-hover:translate-y-0.5 transition-transform">
              <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-[10px] tracking-[0.2em] uppercase">Next</span>
          </button>
        </div>

        {/* Social icons */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6">
          {[
            { label: "Twitter", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
            { label: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", rect: true },
            { label: "Facebook", path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
            { label: "TikTok", path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
          ].map((s) => (
            <a key={s.label} href="#" className="text-zinc-600 hover:text-white transition-colors" aria-label={s.label}>
              {s.rect ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d={s.path} />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
              )}
            </a>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-2 text-zinc-600">
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-zinc-700 relative overflow-hidden">
            <div className="absolute top-0 w-full h-1/2 bg-white animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
