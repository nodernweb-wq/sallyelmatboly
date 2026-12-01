import { getContent } from "@/lib/content";
import { link } from "@/lib/utils";
import Icon from "./Icon";

export default async function Contact() {
  const { CTA, CONTACT_LINKS } = await getContent();
  const [wa, ...rest] = CTA.buttons;
  return (
    <section id="contact" aria-labelledby="cta-h" className="cv wrap py-9">
      <div className="rv mx-auto max-w-xl rounded-[28px] border border-gold/20 bg-[linear-gradient(160deg,#1d1814,#15110e)] p-6 text-center sm:p-9">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 bg-gold/10 text-gold"><Icon n={CTA.icon} className="h-7 w-7" /></span>
        <h2 id="cta-h" className="mt-4 text-[22px] font-extrabold">{CTA.title}</h2>
        <p className="mt-2 text-[13.5px] text-muted">{CTA.text}</p>
        <a href={link(CONTACT_LINKS, wa.id)} rel="noopener" className="mt-6 flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-wa text-[16px] font-extrabold text-[#06301a] shadow-wa transition duration-300 hover:-translate-y-0.5 hover:brightness-105 active:scale-[.97]">{wa.label}<Icon n={wa.icon} className="h-6 w-6" /></a>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {rest.map((b) => <a key={b.id} href={link(CONTACT_LINKS, b.id)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !h-12 !text-[14px]"><Icon n={b.icon} className={`h-5 w-5 ${b.tone === "pink" ? "text-pink" : "text-gold"}`} />{b.label}</a>)}
        </div>
      </div>
    </section>
  );
}
