import { getContent } from "@/lib/content";
import Img from "./Img";

export default async function Footer() {
  const { SITE, FOOTER } = await getContent();
  return (
    <footer className="mt-6 rounded-t-[36px] border-t border-white/5 bg-head py-9 text-center">
      <span className="relative mx-auto block h-[62px] w-[62px] overflow-hidden rounded-full ring-2 ring-gold/70"><Img src={SITE.logo} alt={SITE.name} sizes="62px" icon="mic" /></span>
      <p className="mt-3 font-num text-[21px] font-bold text-gold">{SITE.name}</p>
      <p className="mt-1.5 text-[13px] text-muted">{FOOTER.text}</p>
      <p className="mt-5 text-[12px] font-bold">{SITE.copyright}</p>
    </footer>
  );
}
