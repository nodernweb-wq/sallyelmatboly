import { getContent } from "@/lib/content";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Tiles from "@/components/Tiles";
import Brands from "@/components/Brands";
import Stats from "@/components/Stats";
import About from "@/components/About";
import WorksSection from "@/components/WorksSection";
import Services from "@/components/Services";
import Steps from "@/components/Steps";
import ReviewsSection from "@/components/ReviewsSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const MAP = { hero: Hero, tiles: Tiles, brands: Brands, stats: Stats, about: About, works: WorksSection, services: Services, steps: Steps, reviews: ReviewsSection, contact: Contact };

export default async function Page() {
  const { SECTIONS, SITE, NAV } = await getContent();
  return (
    <>
      <Nav SITE={SITE} NAV={NAV} />
      <main>{SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const C = MAP[s.id]; return <C key={s.id} />; })}</main>
      <Footer />
    </>
  );
}
