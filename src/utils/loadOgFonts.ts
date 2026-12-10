import { fontData, experimental_getFontFileURL } from "astro:assets";

/**
 * Font data for share-image (OG) generation at build time.
 * satori can't read woff2, so this uses the build-only `--font-lora-og`
 * entry in astro.config.ts, which downloads Lora as woff.
 */
export async function loadOgFonts(url: URL) {
  const fonts = fontData["--font-lora-og"];
  // Astro lists each format as its own entry, so match on format too.
  const find = (weight: string) =>
    fonts
      .filter(f => f.weight === weight && f.style === "normal")
      .flatMap(f => f.src)
      .find(src => src.format === "woff")?.url;
  const regularPath = find("400");
  const boldPath = find("700");

  if (regularPath === undefined || boldPath === undefined) {
    throw new Error("Cannot find the font path.");
  }

  const load = (path: string) =>
    fetch(experimental_getFontFileURL(path, url)).then(res =>
      res.arrayBuffer()
    );

  const [regularData, boldData] = await Promise.all([
    load(regularPath),
    load(boldPath),
  ]);
  return { regularData, boldData };
}
