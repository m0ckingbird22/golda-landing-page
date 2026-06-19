"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({ progress, done }: { progress: number; done: boolean }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setHidden(true), 600);
      return () => clearTimeout(t);
    }
  }, [done]);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-600 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <h1 className="text-5xl md:text-7xl font-bold tracking-[0.25em] mb-3">GOLDA</h1>
      <p className="text-xs tracking-[0.3em] text-zinc-500 uppercase mb-10">A New Kind of Coffee</p>
      <div className="w-60 md:w-72">
        <div className="h-[2px] bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-200 ease-out"
            style={{ width: `${Math.round(progress)}%` }}
          />
        </div>
        <p className="text-[10px] text-zinc-600 mt-3 text-center tracking-widest">
          {progress < 100 ? `LOADING ${Math.round(progress)}%` : "READY"}
        </p>
      </div>
    </div>
  );
}
