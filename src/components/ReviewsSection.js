import { getContent } from "@/lib/content";
import Head from "./Head";
import Reviews from "./Reviews";

export default async function ReviewsSection() {
  const { REVIEWS } = await getContent();
  return (
    <section id="reviews" aria-labelledby="rev-h" className="cv border-t border-white/5 py-9">
      <div className="wrap">
        <Head eyebrow={REVIEWS.eyebrow} icon={REVIEWS.eyebrowIcon} title={REVIEWS.title} id="rev-h" />
        <Reviews data={REVIEWS} />
      </div>
    </section>
  );
}
