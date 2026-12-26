import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  const logoUrl = siteConfig.assets.logoUrl.trim();

  return {
    name: `${siteConfig.programName} ${siteConfig.year}`,
    short_name: siteConfig.shortTitle,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0B3B32",
    theme_color: "#0B3B32",
    lang: "id",
    ...(logoUrl
      ? {
          icons: [
            {
              src: logoUrl,
              sizes: "any",
              type: logoUrl.toLowerCase().endsWith(".png")
                ? "image/png"
                : undefined,
            },
          ],
        }
      : {}),
  };
}
