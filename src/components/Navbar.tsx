"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Product", href: "#product" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Nutrition", href: "#nutrition" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 60);
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].href.slice(1));
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(links[i].href.slice(1));
          break;
        }
      }
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-[0.2em]">GOLDA</a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[11px] tracking-[0.15em] uppercase transition-colors ${
                active === l.href.slice(1) ? "text-white" : "text-zinc-500 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <button className="md:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={`block w-5 h-[1.5px] bg-white transition-all ${open ? "rotate-45 translate-y-[3px]" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-white transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-[1.5px] bg-white transition-all ${open ? "-rotate-45 -translate-y-[3px]" : ""}`} />
        </button>
      </div>

      <div className={`md:hidden overflow-hidden transition-all duration-500 bg-black/95 backdrop-blur-xl ${open ? "max-h-72 border-b border-white/5" : "max-h-0"}`}>
        <div className="px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm tracking-[0.1em] uppercase text-zinc-500 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
