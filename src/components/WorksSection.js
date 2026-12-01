import { getContent } from "@/lib/content";
import Img from "./Img";
import Head from "./Head";
import Works from "./Works";

export default async function WorksSection() {
  const { WORKS } = await getContent();
  const covers = Object.fromEntries(WORKS.items.map((w) => [w.id, <Img key={w.id} src={w.cover} sizes="(min-width:1024px) 270px, 46vw" icon="film" />]));
  return (
    <section id="works" aria-labelledby="works-h" className="cv wrap py-8">
      <Head eyebrow={WORKS.eyebrow} icon={WORKS.eyebrowIcon} title={WORKS.title} id="works-h" />
      <Works covers={covers} data={WORKS} />
    </section>
  );
}
