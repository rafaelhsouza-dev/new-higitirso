import type { MetadataRoute } from "next";
import { solutions } from "@/content/solutions";
import { sectors } from "@/content/sectors";
import { posts } from "@/content/posts";
import { absolute } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17");
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absolute(path),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/solucoes", 0.9),
    ...solutions.map((s) => page(`/solucoes/${s.slug}`, 0.8)),
    page("/setores", 0.9),
    ...sectors.map((s) => page(`/setores/${s.slug}`, 0.8)),
    page("/servicos", 0.8),
    page("/marcas", 0.7),
    page("/higpro", 0.7),
    page("/empresa", 0.7),
    page("/blog", 0.6, "weekly"),
    ...posts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.5), lastModified: new Date(p.date) })),
    page("/contactos", 0.8),
    page("/privacidade", 0.2, "yearly"),
    page("/termos", 0.2, "yearly"),
  ];
}
