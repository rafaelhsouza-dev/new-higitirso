import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PostCard } from "@/components/sections/cards";
import { Button, Chip } from "@/components/ui/primitives";
import { formatDate, getPost, posts } from "@/content/posts";
import { getSolution } from "@/content/solutions";
import { site } from "@/content/site";
import { JsonLd, absolute, breadcrumbLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, image: p.image, type: "article" });
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const more = posts.filter((o) => o.slug !== p.slug).slice(0, 3);
  const crumbs = [
    { label: "Início", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: p.title, href: `/blog/${p.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.excerpt,
          image: absolute(p.image),
          datePublished: p.date,
          dateModified: p.date,
          inLanguage: "pt-PT",
          mainEntityOfPage: absolute(`/blog/${p.slug}`),
          author: { "@type": "Organization", name: `Equipa ${site.name}`, url: site.url },
          publisher: { "@id": absolute("/#organizacao") },
        }}
      />
      <article>
        <header className="relative bg-navy-950 pt-36 pb-48 text-white sm:pt-44">
          <div className="grain absolute inset-0 opacity-25" />
          <div className="container-x relative max-w-4xl">
            <nav aria-label="Caminho" className="mb-8">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                {crumbs.slice(0, 2).map((c, i) => (
                  <li key={c.href} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
                    <Link href={c.href} className="hover:text-white">
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ol>
            </nav>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">{p.category}</span>
            <h1 className="title-xl mt-6 text-white" data-reveal="up">
              {p.title}
            </h1>
            <p className="mt-6 text-lg text-white/75">{p.excerpt}</p>
            <p className="mt-6 text-sm text-white/60">
              Equipa {site.name} · <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min de leitura
            </p>
          </div>
        </header>
        <div className="container-x relative -mt-32 max-w-5xl">
          <div className="shape-drop relative aspect-[16/8] overflow-hidden bg-mist shadow-2xl shadow-navy-900/20" data-reveal="scale">
            <Image src={p.image} alt="" fill priority sizes="(min-width:1024px) 1000px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="container-x max-w-3xl py-16 sm:py-20">
          <div className="space-y-6 text-lg leading-relaxed text-ink/85">
            {p.body.map((b, i) =>
              b.type === "h2" ? (
                <h2 key={i} className="title-md pt-6">
                  {b.text}
                </h2>
              ) : b.type === "list" ? (
                <ul key={i} className="space-y-3">
                  {b.items.map(([k, v]) => (
                    <li key={k} className="flex gap-3">
                      <span className="mt-3 size-2 shrink-0 rounded-full bg-brand-500" />
                      <span>
                        <strong className="font-semibold text-navy-900">{k}:</strong> {v}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p key={i}>{b.text}</p>
              ),
            )}
          </div>
          <aside className="mt-14 rounded-[2rem] bg-mist p-8 sm:p-10">
            <p className="text-xl font-bold text-navy-900">Precisa de ajuda a escolher?</p>
            <p className="mt-2 text-muted">Fale com a nossa equipa: ajudamos a escolher os produtos certos para o seu espaço.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href="/contactos#proposta">Pedir proposta</Button>
              {p.related.map((slug) => {
                const s = getSolution(slug);
                return s ? (
                  <Chip key={slug} href={`/solucoes/${slug}`}>
                    {s.name}
                  </Chip>
                ) : null;
              })}
            </div>
          </aside>
        </div>
      </article>
      <section className="container-x pb-8">
        <h2 className="title-md mb-10">Continue a ler</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {more.map((m) => (
            <PostCard key={m.slug} p={m} />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
