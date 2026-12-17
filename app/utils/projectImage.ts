// Project screenshots are stored as PNG originals; `scripts/optimize-images.mjs`
// generates `<name>-480.webp` and `<name>-960.webp` next to each one.
export function projectImage(src: string) {
  if (!src.endsWith(".png")) return { src, srcset: undefined };

  const base = src.slice(0, -".png".length);
  return {
    src: `${base}-960.webp`,
    srcset: `${base}-480.webp 480w, ${base}-960.webp 960w`,
  };
}
