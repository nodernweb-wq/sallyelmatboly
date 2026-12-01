import localFont from "next/font/local";
import "./globals.css";
import { buildMetadata, jsonLd } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { SITE as D } from "@/data/site";

const ar = localFont({ src: "../fonts/cairo-arabic.woff2", weight: "200 1000", variable: "--f-ar", display: "swap", adjustFontFallback: false });
const lat = localFont({ src: "../fonts/cairo-latin.woff2", weight: "200 1000", variable: "--f-lat", display: "swap", adjustFontFallback: false });
const num = localFont({ src: "../fonts/outfit.woff2", weight: "100 900", variable: "--f-num", display: "swap", adjustFontFallback: false });

export async function generateMetadata() { return buildMetadata(await getContent()); }
export const viewport = { themeColor: D.themeColor, colorScheme: "dark", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }) {
  const c = await getContent();
  return (
    <html lang={D.lang} dir={D.dir} className={`${ar.variable} ${lat.variable} ${num.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(c)) }} />
        {children}
      </body>
    </html>
  );
}
