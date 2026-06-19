"use client";

import { useState, useEffect, useCallback } from "react";
import { drinks, getFrameUrl } from "@/lib/drinks";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProductSection from "@/components/ProductSection";
import IngredientsSection from "@/components/IngredientsSection";
import NutritionSection from "@/components/NutritionSection";
import ReviewsSection from "@/components/ReviewsSection";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const FAST_LOAD = 20; // frames to load before showing site

export default function Home() {
  const [drinkIdx, setDrinkIdx] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const drink = drinks[drinkIdx];

  // Fast initial preload, then background load the rest
  useEffect(() => {
    const d = drinks[0];
    let loaded = 0;

    const step = Math.floor(d.frameCount / FAST_LOAD);
    const priorityFrames: number[] = [];
    for (let i = 0; i < FAST_LOAD; i++) priorityFrames.push(Math.min(i * step, d.frameCount - 1));
    if (!priorityFrames.includes(0)) priorityFrames[0] = 0;

    const onLoaded = () => {
      loaded++;
      setProgress((loaded / priorityFrames.length) * 100);
      if (loaded >= priorityFrames.length) setReady(true);
    };

    const imgs: HTMLImageElement[] = [];

    for (const idx of priorityFrames) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = onLoaded;
      img.onerror = onLoaded;
      img.src = getFrameUrl(d, idx);
      imgs.push(img);
    }

    // Background load the rest
    const bgLoad = (start: number) => {
      const batch = 8;
      const end = Math.min(start + batch, d.frameCount);
      for (let i = start; i < end; i++) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = getFrameUrl(d, i);
        imgs.push(img);
      }
      if (end < d.frameCount) setTimeout(() => bgLoad(end), 80);
    };
    setTimeout(() => bgLoad(0), 500);

    // Safety: force ready after 6s
    const timer = setTimeout(() => setReady(true), 6000);

    return () => {
      clearTimeout(timer);
      imgs.forEach((img) => { img.onload = null; img.onerror = null; });
    };
  }, []);

  const switchDrink = useCallback((dir: "prev" | "next") => {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setDrinkIdx((prev) => dir === "next" ? (prev + 1) % drinks.length : prev === 0 ? drinks.length - 1 : prev - 1);
      setTimeout(() => setTransitioning(false), 100);
    }, 500);
  }, [transitioning]);

  return (
    <>
      <LoadingScreen progress={progress} done={ready} />
      <Navbar />
      <main>
        <Hero
          drink={drink}
          drinkIndex={drinkIdx}
          totalDrinks={drinks.length}
          onPrev={() => switchDrink("prev")}
          onNext={() => switchDrink("next")}
          isTransitioning={transitioning}
        />
        <ProductSection drink={drink} />
        <IngredientsSection drink={drink} />
        <NutritionSection drink={drink} />
        <ReviewsSection drink={drink} />
        <FAQSection drink={drink} />
        <CTASection drink={drink} />
      </main>
      <Footer />
    </>
  );
}
