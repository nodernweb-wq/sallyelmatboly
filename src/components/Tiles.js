import { getContent } from "@/lib/content";
import Icon from "./Icon";

export default async function Tiles() {
  const { TILES } = await getContent();
  return (
    <section aria-label="التخصصات" className="wrap py-4">
      <ul className="rv grid grid-cols-4 gap-2 rounded-3xl border border-line/80 bg-card/60 p-3">
        {TILES.map((t) => (
          <li key={t.label} className="group flex flex-col items-center gap-2 py-1.5">
            <span className={`grid h-11 w-11 place-items-center rounded-full border border-white/5 transition duration-500 group-hover:-translate-y-1 group-hover:scale-110 tile-${t.tone}`}><Icon n={t.icon} className="h-5 w-5" /></span>
            <span className="text-[12px] font-bold">{t.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
