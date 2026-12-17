import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Higitirso – Soluções de Higiene",
    short_name: "Higitirso",
    description: "Especialistas em higiene e limpeza profissional para empresas e instituições.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#08344d",
    lang: "pt-PT",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
