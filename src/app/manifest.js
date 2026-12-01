import { getContent } from "@/lib/content";

export default async function manifest() {
  const { SITE } = await getContent();
  return { name: SITE.name, short_name: SITE.nameShort, description: SITE.description, lang: "ar", dir: "rtl", start_url: "/", display: "standalone", background_color: SITE.themeColor, theme_color: SITE.themeColor, icons: [{ src: "/icon.png", sizes: "192x192", type: "image/png" }] };
}
