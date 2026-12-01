import { getContent } from "@/lib/content";
import Icon from "./Icon";

export default async function Brands() {
  const { BRANDS } = await getContent();
  return (
    <section id="brands" aria-labelledby="brands-h" className="cv border-y border-white/5 py-8">
      <div className="wrap rv text-center">
        <p className="eyebrow justify-center"><Icon n={BRANDS.eyebrowIcon} className="h-4 w-4" />{BRANDS.eyebrow}</p>
        <h2 id="brands-h" className="mt-2.5 text-[22px] font-extrabold text-white sm:text-3xl">{BRANDS.title}</h2>
      </div>
      <div dir="ltr" className="marquee-wrap mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 gap-3 pe-3" aria-hidden={k === 1}>
              {[...BRANDS.items, ...BRANDS.items].map((b, i) => (
                <li key={i} dir="rtl" className="flex h-12 shrink-0 items-center gap-2.5 rounded-2xl border border-line bg-card px-5 text-[14.5px] font-bold"><Icon n={b.icon} className="h-[18px] w-[18px] text-gold" />{b.name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
