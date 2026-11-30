import localFont from "next/font/local";
import "./globals.css";
import { metadata as meta, jsonLd } from "@/lib/seo";
import { SITE } from "@/data/site";

const ar = localFont({ src: "../fonts/cairo-arabic.woff2", weight: "200 1000", variable: "--f-ar", display: "swap", adjustFontFallback: false });
const lat = localFont({ src: "../fonts/cairo-latin.woff2", weight: "200 1000", variable: "--f-lat", display: "swap", adjustFontFallback: false });
const num = localFont({ src: "../fonts/outfit.woff2", weight: "100 900", variable: "--f-num", display: "swap", adjustFontFallback: false });

export const metadata = meta;
export const viewport = { themeColor: SITE.themeColor, colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang={SITE.lang} dir={SITE.dir} className={`${ar.variable} ${lat.variable} ${num.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd()) }} />
        {children}
      </body>
    </html>
  );
}
