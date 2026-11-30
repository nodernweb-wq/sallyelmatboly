"use client";
import { useState } from "react";
import { WORKS } from "@/data/site";
import Icon from "./Icon";

// `covers` = {id: server-rendered <Img/>} so next/image stays on the server.
export default function Works({ covers }) {
  const [f, setF] = useState("all");
  const [all, setAll] = useState(false);
  const [playing, setPlaying] = useState(null);
  const list = WORKS.items.filter((w) => f === "all" || w.cat === f);
  const shown = all ? list : list.slice(0, WORKS.initial);

  return (
    <>
      <div
        role="tablist"
        aria-label="تصفية الأعمال"
        className="no-scrollbar -mx-5 mt-5 flex gap-2.5 overflow-x-auto px-5 sm:mx-0 sm:px-0"
      >
        {WORKS.filters.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={f === t.id}
            onClick={() => {
              setF(t.id);
              setAll(false);
              setPlaying(null);
            }}
            className={`h-10 shrink-0 rounded-full border px-5 text-[13px] font-bold transition duration-300 active:scale-95 ${f === t.id ? "border-gold-d bg-gold-d text-[#2a2008] shadow-gold" : "border-line bg-card text-ink hover:border-gold/40"}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-5">
        {shown.map((w, i) => {
          const pink = w.tone === "pink";
          const isPlay = playing === w.id && w.video;
          const Btn = ({ className = "" }) => (
            <span
              className={`absolute start-1/2 top-[44%] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition duration-500 group-hover:scale-110 ${pink ? "pulse-pink bg-pink text-[#3a0a1c]" : "pulse-gold bg-gold-d text-[#2a2008]"} ${className}`}
            >
              <Icon n="play" className="h-[18px] w-[18px]" />
            </span>
          );
          const inner = (
            <>
              {isPlay ? (
                <video
                  src={w.video}
                  controls
                  autoPlay
                  playsInline
                  className="absolute inset-0 z-10 h-full w-full bg-black object-cover"
                />
              ) : (
                covers[w.id]
              )}
              {!isPlay && (
                <>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
                  <span
                    className={`absolute end-3 top-3 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur-md ${pink ? "border-pink/60 bg-pink/15 text-[#ffb3cf]" : "border-white/15 bg-black/60 text-gold"}`}
                  >
                    {w.badge}
                  </span>
                  <Btn />
                  <div className="absolute inset-x-3 bottom-3.5">
                    {/* <h3 className="text-[12.5px] font-extrabold leading-snug">
                      {w.title}
                    </h3> */}
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] font-extrabold text-gold">
                      <span dir="ltr" className="font-num">
                        {w.views}
                      </span>
                      {WORKS.viewsWord}
                      <Icon n="eye" className="h-4 w-4" />
                    </p>
                  </div>
                </>
              )}
            </>
          );
          const cls =
            "group relative block aspect-[9/15.6] w-full overflow-hidden rounded-3xl border border-line/80 bg-[#0b0908] transition duration-500 hover:-translate-y-1 hover:border-gold/40";
          return (
            <li key={`${f}-${w.id}`} className="pop" style={{ "--i": i % 4 }}>
              {w.video ? (
                <button
                  type="button"
                  aria-label={`تشغيل ${w.title}`}
                  onClick={() => setPlaying(w.id)}
                  className={`${cls} text-start`}
                >
                  {inner}
                </button>
              ) : w.href ? (
                <a
                  href={w.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={w.title}
                  className={cls}
                >
                  {inner}
                </a>
              ) : (
                <div className={cls}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      {!all && list.length > WORKS.initial && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-card px-8 text-[13.5px] font-bold text-gold transition hover:-translate-y-0.5 hover:border-gold/40 active:scale-95"
          >
            {WORKS.more}
            <Icon n="chevd" className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
