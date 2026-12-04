import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sporting 241",
    short_name: "Sporting 241",
    description: "Le sport au service de la jeunesse gabonaise",
    start_url: "/",
    display: "standalone",
    background_color: "#000c30",
    theme_color: "#000c30",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
