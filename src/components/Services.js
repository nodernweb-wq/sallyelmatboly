import { getContent } from "@/lib/content";
import Head from "./Head";
import Icon from "./Icon";

export default async function Services() {
  const { SERVICES } = await getContent();
  return (
    <section id="services" aria-labelledby="srv-h" className="cv border-t border-white/5 py-9">
      <div className="wrap">
        <Head eyebrow={SERVICES.eyebrow} icon={SERVICES.eyebrowIcon} title={SERVICES.title} sub={SERVICES.sub} id="srv-h" />
        <ul className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.items.map((s) => (
            <li key={s.title} className="rv group flex items-center gap-4 rounded-3xl border border-line/80 bg-surface p-4 transition duration-500 hover:-translate-y-1 hover:border-gold/30">
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/5 transition duration-500 group-hover:scale-105 tile-${s.tone}`}><Icon n={s.icon} className="h-6 w-6" /></span>
              <div><h3 className="text-[17px] font-extrabold leading-tight">{s.title}</h3><p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{s.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
