import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Guntha Mantri",
    short_name: "Guntha Mantri",
    description: "Land investment in Mumbai 3.0 and Navi Mumbai",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF8",
    theme_color: "#101A2C",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
