import { REVIEWS } from "@/data/site";
import Head from "./Head";
import Reviews from "./Reviews";

export default function ReviewsSection() {
  return (
    <section id="reviews" aria-labelledby="rev-h" className="cv border-t border-white/5 py-9">
      <div className="wrap">
        <Head eyebrow={REVIEWS.eyebrow} icon={REVIEWS.eyebrowIcon} title={REVIEWS.title} id="rev-h" />
        <Reviews />
      </div>
    </section>
  );
}
