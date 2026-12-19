import Image from "next/image";

/**
 * Wrapper around next/image that REQUIRES alt text (good for SEO + accessibility).
 * Use `fill` inside a positioned parent, or pass width + height.
 * Pass priority for above-the-fold images (LCP).
 */
export default function SiteImage({ src, alt, width, height, fill = false, priority = false, sizes = "(min-width: 1024px) 33vw, 100vw", className, quality = 80 }) {
  if (typeof alt !== "string") {
    throw new Error(`SiteImage: "alt" is required (src: ${src})`);
  }
  return fill ? (
    <Image src={src} alt={alt} fill sizes={sizes} priority={priority} quality={quality} className={className} />
  ) : (
    <Image src={src} alt={alt} width={width} height={height} sizes={sizes} priority={priority} quality={quality} className={className} />
  );
}
