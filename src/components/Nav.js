"use client";
import { useState } from "react";
import Image from "next/image";
import Icon from "./Icon";

export default function Nav({ SITE, NAV }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-head/90 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5" aria-label={SITE.name}>
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/70"><Image src={SITE.logo} alt="" fill sizes="40px" priority className="object-cover" /></span>
          <span className="leading-none"><span className="block font-num text-[20px] font-bold tracking-tight text-gold">{SITE.nameShort}</span><span className="mt-0.5 block text-end font-num text-[12px] text-muted">{SITE.nameSub}</span></span>
        </a>
        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-sm font-semibold text-muted transition-colors hover:text-gold">{n.label}</a>)}
        </nav>
        <button type="button" aria-expanded={open} aria-controls="menu" aria-label="القائمة" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-card text-gold transition active:scale-90 lg:hidden"><Icon n={open ? "close" : "menu"} /></button>
      </div>
      <div id="menu" className={`absolute inset-x-0 top-full grid overflow-hidden bg-head/95 backdrop-blur-xl transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:hidden ${open ? "grid-rows-[1fr] border-b border-white/5 shadow-[0_24px_40px_-20px_rgba(0,0,0,.8)]" : "grid-rows-[0fr]"}`}>
        <div className="min-h-0">
          <nav aria-label="قائمة الموبايل" className="wrap flex flex-col pb-3">
            {NAV.map((n, i) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${i * 45}ms` : "0ms" }} className={`border-t border-white/5 py-3.5 text-[17px] font-bold transition duration-500 ${open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{n.label}</a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}