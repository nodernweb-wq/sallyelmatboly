import { SITE, HERO } from "@/data/site";
import { abs } from "@/lib/seo";

export default function sitemap() { return [{ url: SITE.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1, images: [abs(HERO.image)] }]; }
