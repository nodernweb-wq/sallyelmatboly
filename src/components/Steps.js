import { getContent } from "@/lib/content";
import Head from "./Head";

const bg = { gold: "bg-gold-d", peach: "bg-peach", pink: "bg-pink" };

export default async function Steps() {
  const { STEPS } = await getContent();
  return (
    <section id="steps" aria-labelledby="stp-h" className="cv border-t border-white/5 py-9">
      <div className="wrap">
        <Head eyebrow={STEPS.eyebrow} icon={STEPS.eyebrowIcon} title={STEPS.title} id="stp-h" />
        <ol className="relative mx-auto mt-6 max-w-2xl">
          <span className="absolute bottom-6 start-[21px] top-6 border-s-2 border-dashed border-gold-d/45" aria-hidden="true" />
          {STEPS.items.map((s, i) => (
            <li key={s.n} className="rv relative flex items-center gap-3.5 pb-4 last:pb-0" style={{ "--i": i }}>
              <span className={`relative z-10 grid h-[44px] w-[44px] shrink-0 place-items-center rounded-full font-num text-[17px] font-extrabold text-[#2a1a05] shadow-[0_0_20px_-4px_currentColor] ${bg[s.tone]}`}>{s.n}</span>
              <div className="flex h-[52px] flex-1 items-center rounded-2xl border border-line/80 bg-surface px-5 text-[14.5px] font-bold transition duration-500 hover:border-gold/30 hover:-translate-x-1">{s.text}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
