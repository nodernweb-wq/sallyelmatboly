import { getContent } from "@/lib/content";
import { wa } from "@/lib/utils";
import Img from "./Img";
import Icon from "./Icon";

export default async function Hero() {
  const { HERO, CONTACT_LINKS } = await getContent();
  const p = HERO.primary;
  return (
    <section id="top" className="relative h-[calc(100vh-64px)] h-[calc(100svh-64px)] min-h-[560px] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden lg:inset-y-0 lg:end-0 lg:start-auto lg:w-[50%]">
        <div className="hero-img absolute inset-0"><Img src={HERO.image} alt={HERO.alt} priority sizes="(min-width:1024px) 50vw, 100vw" quality={78} className="origin-[62%_22%] scale-[1.12] object-[50%_18%]" /></div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,16,14,.55),transparent_18%,transparent_48%,rgba(18,16,14,.92))] lg:bg-[linear-gradient(90deg,transparent_50%,#12100e),linear-gradient(180deg,rgba(18,16,14,.4),transparent_20%,transparent_80%,rgba(18,16,14,.6))]" />
      </div>
      <div className="drop absolute inset-x-0 top-5 z-10 flex justify-center lg:justify-end lg:pe-[calc(25%-100px)]">
        <span className="flex items-center gap-2.5 rounded-full border border-white/10 bg-black/65 py-2 ps-3 pe-2.5 text-[12.5px] font-bold backdrop-blur-md">
          <i className="pulse-gold grid h-5 w-5 place-items-center rounded-full bg-gold/90"><i className="h-2 w-2 rounded-full bg-[#2a2008]" /></i>
          {HERO.badge.text}<i className="h-1 w-1 rounded-full bg-muted" />{HERO.badge.place}
        </span>
      </div>
      <div className="wrap relative z-10 flex h-full items-end pb-4 lg:items-center lg:pb-0">
        <div className="hero-card panel w-full border-white/10 bg-surface/85 p-5 shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)] backdrop-blur-xl lg:max-w-[540px] lg:p-8">
          <p className="flex items-center gap-2 font-num text-[13.5px] font-bold text-gold"><Icon n="verified" className="h-[18px] w-[18px]" />{HERO.brand}</p>
          <h1 className="mt-3 text-[clamp(1.35rem,6.2vw,1.55rem)] font-extrabold leading-[1.35] text-white sm:text-3xl lg:text-[2.35rem] lg:leading-[1.3]">{HERO.title}</h1>
          <p className="mt-2.5 text-[13.5px] leading-[1.75] text-muted lg:text-[15.5px]">{HERO.text}</p>
          <div className="mt-4 grid grid-cols-[1.12fr_1fr] gap-3 lg:mt-6">
            <a href={wa(CONTACT_LINKS, p.text)} rel="noopener" className="btn btn-gold !h-[50px] !px-3"><Icon n="arrowL" className="h-[18px] w-[18px]" />{p.label}</a>
            <a href={HERO.secondary.href} className="btn btn-ghost !h-[50px] !px-3 !text-[14px]"><Icon n="playc" className="h-5 w-5 text-gold" />{HERO.secondary.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
