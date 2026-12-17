import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostCard } from "@/components/sections/cards";
import { formatDate, posts } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blog: novidades e guias de higiene profissional",
  description: "Novos produtos, feiras e conselhos práticos de higiene e limpeza profissional, da equipa Higitirso.",
  path: "/blog",
});

export default function BlogPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Novidades e guias."
        text="Novos produtos, feiras e conselhos práticos de higiene profissional."
        image="/imagens/blog/toalhas.webp"
        crumbs={[{ label: "Blog", href: "/blog" }]}
      />
      <section className="container-x py-20 sm:py-28">
        <Link href={`/blog/${first.slug}`} className="group grid items-center gap-10 lg:grid-cols-2" data-reveal="up">
          <div className="shape-drop relative aspect-[16/10] overflow-hidden bg-mist">
            <Image src={first.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
          </div>
          <div>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{first.category}</span>
            <h2 className="title-lg mt-5 transition-colors group-hover:text-brand-600">{first.title}</h2>
            <p className="lead mt-4">{first.excerpt}</p>
            <p className="mt-5 text-sm text-muted">
              <time dateTime={first.date}>{formatDate(first.date)}</time> · {first.readingMinutes} min de leitura
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-600">
              Ler artigo <ArrowUpRight className="size-4" />
            </span>
          </div>
        </Link>
        <div className="mt-20 grid gap-10 md:grid-cols-2 lg:grid-cols-3" data-reveal="up" data-stagger>
          {rest.map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
