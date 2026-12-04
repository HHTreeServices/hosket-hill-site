import type { MetadataRoute } from "next";
import { site } from "@/data/site";

// Web app manifest: name and icons used when the site is saved to a phone's home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: "Tree surgeons in Carlisle, working across Cumbria, the Lake District and the North West.",
    start_url: "/",
    display: "browser",
    background_color: "#ede7db",
    theme_color: "#0b241c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
