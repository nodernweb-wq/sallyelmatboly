import Image from "next/image";
import { exists } from "@/lib/assets";
import Icon from "./Icon";

// next/image (fill). Missing photo -> clean placeholder, never a broken image.
export default function Img({ src, alt = "", sizes, priority = false, quality = 75, className = "", icon = "film" }) {
  if (!exists(src)) {
    return <div role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} className="absolute inset-0 grid place-items-center bg-[radial-gradient(120%_90%_at_30%_10%,#2a221c,#16120f_60%,#0d0b0a)] text-[#3b3128]"><Icon n={icon} className="h-9 w-9" /></div>;
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={`object-cover ${className}`} />;
}
