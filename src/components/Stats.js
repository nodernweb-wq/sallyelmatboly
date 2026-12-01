import { getContent } from "@/lib/content";

export default async function Stats() {
  const { STATS } = await getContent();
  return (
    <section aria-label="أرقام" className="wrap py-7">
      <ul className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <li key={s.label} className="rv rounded-3xl border border-line/80 bg-card py-7 text-center transition duration-500 hover:-translate-y-1 hover:border-gold/30" style={{ "--i": i }}>
            <div dir="ltr" className={`font-num text-[40px] font-extrabold leading-none tone-${s.tone}`}>{s.value}</div>
            <div className="mt-2.5 text-[13px] font-bold">{s.label}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
