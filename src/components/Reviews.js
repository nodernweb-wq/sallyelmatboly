"use client";
import { useRef, useState } from "react";
import { REVIEWS } from "@/data/site";
import Icon from "./Icon";

export default function Reviews() {
  const ref = useRef(null);
  const [act, setAct] = useState(0);
  const n = REVIEWS.items.length;

  const onScroll = () => {
    const el = ref.current; if (!el || n < 2) return;
    const max = el.scrollWidth - el.clientWidth;
    setAct(Math.min(n - 1, Math.max(0, Math.round((Math.abs(el.scrollLeft) / (max || 1)) * (n - 1)))));
  };
  const go = (i) => {
    const el = ref.current; if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: -(max * i) / (n - 1 || 1), behavior: "smooth" });
  };

  return (
    <>
      <ul ref={ref} onScroll={onScroll} className="no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" aria-label="آراء العملاء">
        {REVIEWS.items.map((r) => (
          <li key={r.name} className="w-[86%] shrink-0 snap-center overflow-hidden rounded-[28px] border border-[#1f3d35] bg-[#0c1512] sm:w-[360px]">
            <div className="flex items-center justify-between bg-chat px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="relative grid h-10 w-10 place-items-center rounded-full bg-[#1d5a4b] text-[16px] font-bold text-[#c9f5e5]">{r.initial}<i className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full bg-wa ring-2 ring-chat" /></span>
                <div className="leading-tight"><p className="text-[13.5px] font-bold">{r.name}</p><p className="mt-0.5 text-[11.5px] text-[#9fc5b9]">{r.status}</p></div>
              </div>
              <div className="flex items-center gap-3.5 text-[#b9d6cc]"><Icon n="video" className="h-5 w-5" /><Icon n="call" className="h-[18px] w-[18px]" /><Icon n="dots" className="h-5 w-5" /></div>
            </div>
            <div className="dots space-y-4 px-4 py-5">
              <div className="me-auto max-w-[88%] rounded-2xl rounded-se-md border border-white/5 bg-[#18211e] px-4 py-3 text-[14px] leading-[1.7]"><p>{r.in}</p><p dir="ltr" className="mt-1.5 text-end font-num text-[10.5px] text-[#8a9a94]">{r.inTime}</p></div>
              <div className="ms-auto max-w-[88%] rounded-2xl rounded-ss-md bg-chat-out px-4 py-3 text-[14px] leading-[1.7]"><p>{r.out}</p><p className="mt-1.5 flex items-center justify-end gap-1.5 font-num text-[10.5px] text-[#9fc5b9]"><Icon n="ticks" className="h-3.5 w-3.5 text-[#53bdeb]" />{r.outTime}</p></div>
            </div>
            <div className="flex items-center justify-between border-t border-white/5 bg-[#12100e]/80 px-4 py-3 text-[12px]">
              <span className="flex items-center gap-1.5 font-bold text-gold"><Icon n="verified" className="h-4 w-4" />{r.role}</span>
              <span className="text-muted">{r.project}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-4 text-[12.5px] text-muted sm:hidden">
        <span className="flex items-center gap-1.5">{REVIEWS.items.map((r, i) => <button key={r.name} type="button" aria-label={`رأي ${i + 1}`} onClick={() => go(i)} className={`h-1.5 rounded-full transition-all duration-500 ${i === act ? "w-6 bg-gold" : "w-1.5 bg-[#3a322b]"}`} />)}</span>
        <span className="flex items-center gap-1.5"><Icon n="swipe" className="h-4 w-4" />{REVIEWS.hint}</span>
      </div>
    </>
  );
}
