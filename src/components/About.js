import { getContent } from "@/lib/content";
import Img from "./Img";
import Icon from "./Icon";

export default async function About() {
  const { ABOUT, SITE } = await getContent();
  return (
    <section id="about" aria-label="عني" className="cv wrap py-5">
      <div className="rv relative overflow-hidden rounded-[28px] border border-gold/15 bg-[linear-gradient(160deg,#1f1a15,#15110e)] p-5 sm:p-8 lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
        <div className="pointer-events-none absolute -top-24 start-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-gold/10 blur-[80px]" aria-hidden="true" />
        <div className="relative lg:order-1">
          <div className="flex items-center justify-between lg:hidden">
            <span className="flex items-center gap-1.5 rounded-xl border border-gold/30 bg-gold/10 px-3 py-1.5 text-[12.5px] font-bold text-gold"><Icon n="shield" className="h-4 w-4" />{ABOUT.badge}</span>
            <span dir="ltr" className="font-num text-[12.5px] font-bold text-pink">{ABOUT.role}</span>
          </div>
          <div className="relative mx-auto mt-5 h-[116px] w-[116px] lg:mt-0 lg:h-[220px] lg:w-[220px]">
            <div className="relative h-full w-full overflow-hidden rounded-full ring-2 ring-gold/80 ring-offset-4 ring-offset-[#17120f]"><Img src={ABOUT.image} alt={ABOUT.alt} sizes="220px" className="object-[50%_12%] scale-[1.15]" /></div>
            <span className="absolute -bottom-1 end-0 h-11 w-11 overflow-hidden rounded-full ring-2 ring-[#17120f] lg:h-16 lg:w-16"><Img src={SITE.logo} alt="" sizes="64px" icon="mic" /></span>
          </div>
        </div>
        <div className="relative lg:order-2 lg:self-center">
          <div className="hidden items-center justify-between lg:flex">
            <span className="flex items-center gap-1.5 rounded-xl border border-gold/30 bg-gold/10 px-3 py-1.5 text-[12.5px] font-bold text-gold"><Icon n="shield" className="h-4 w-4" />{ABOUT.badge}</span>
            <span dir="ltr" className="font-num text-[13px] font-bold text-pink">{ABOUT.role}</span>
          </div>
          <p className="mt-6 text-[14.5px] leading-[2] text-[#d8cfc4] lg:mt-5 lg:text-[16px]">{ABOUT.text}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {ABOUT.chips.map((c) => <li key={c.label} className="flex items-center justify-center gap-2 rounded-xl border border-line bg-card/70 px-2 py-3 text-[11.5px] font-bold sm:text-[13px]"><Icon n={c.icon} className="h-[18px] w-[18px] shrink-0 text-gold" />{c.label}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
