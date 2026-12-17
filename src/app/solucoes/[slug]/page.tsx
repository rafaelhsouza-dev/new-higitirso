import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { InlineCta } from "@/components/sections/InlineCta";
import { BrandLogo, SolutionCard } from "@/components/sections/cards";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { getSolution, solutions } from "@/content/solutions";
import { getBrand } from "@/content/brands";
import { sectorsForSolution } from "@/content/links";
import { site } from "@/content/site";
import { JsonLd, pageMetadata, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solucoes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return pageMetadata({ title: `${s.name} para empresas`, description: `${s.title} ${s.short}`, path: `/solucoes/${s.slug}`, image: s.image });
}

export default async function SolucaoPage({ params }: PageProps<"/solucoes/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();
  const brandList = s.brands.map(getBrand).filter((b) => !!b);
  const relatedSectors = sectorsForSolution(s.slug);
  const idx = solutions.indexOf(s);
  const others = [1, 2, 3, 4].map((n) => solutions[(idx + n) % solutions.length]);
  const proposalHref = `/contactos?solucao=${s.slug}#proposta`;

  return (
    <>
      <JsonLd data={serviceLd(s.name, s.intro, `/solucoes/${s.slug}`, "Empresas e instituições")} />
      <PageHero
        eyebrow={s.eyebrow}
        icon={s.icon}
        title={s.title}
        text={s.intro}
        image={s.image}
        imageAlt={s.imageAlt}
        crumbs={[
          { label: "Soluções", href: "/solucoes" },
          { label: s.name, href: `/solucoes/${s.slug}` },
        ]}
      >
        <Button href={proposalHref} variant="light">
          Pedir proposta
        </Button>
        <Button href={site.phone.href} variant="ghost-light" icon="none">
          {site.phone.display}
        </Button>
      </PageHero>

      {/* O que inclui */}
      <section className="container-x py-20 sm:py-28">
        <SectionHeading eyebrow="O que inclui" title={s.short} />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-reveal="up" data-stagger>
          {s.groups.map((g) => (
            <article key={g.title} className="group rounded-[2rem] border border-line bg-white p-8 transition-all duration-500 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-600/10">
              <h3 className="text-xl font-bold">{g.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{g.text}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700">
                    {i}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Produtos: galeria uniforme, sem montagens */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Alguns dos produtos que fornecemos" title="Qualidade profissional, marcas de confiança." text="Uma amostra da gama. Diga-nos o que usa hoje e preparamos a proposta com os produtos certos para o seu espaço." />
          <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" data-reveal="up" data-stagger>
            {s.products.map((p) => (
              <li key={p.src} className="group">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-white p-6 ring-1 ring-line transition-shadow duration-500 group-hover:shadow-xl group-hover:shadow-brand-600/10">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 22vw, 45vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-3 px-1 text-sm font-medium text-navy-900">{p.alt}</p>
              </li>
            ))}
          </ul>
          <InlineCta
            className="mt-12"
            title="Não encontra o produto que procura?"
            text="Temos mais de 800 referências em catálogo. Diga-nos o que usa hoje e encontramos o produto certo ou um equivalente."
            href={proposalHref}
          />
        </div>
      </section>

      {/* Porquê connosco */}
      <section className="container-x grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="shape-drop relative aspect-[4/5] overflow-hidden" data-reveal="left">
            <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.2">
              <Image src={s.image} alt="" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-6">
          <SectionHeading eyebrow="Porquê connosco" title={`O que fazemos em ${s.name.toLowerCase()}.`} />
          <ul className="mt-10 space-y-4" data-reveal="up" data-stagger>
            {s.benefits.map((b) => (
              <li key={b.title} className="flex gap-5 rounded-3xl border border-line p-6">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                  <Check className="size-5" strokeWidth={2.5} />
                </span>
                <span>
                  <span className="block text-lg font-semibold text-navy-900">{b.title}</span>
                  <span className="mt-1 block leading-relaxed text-muted">{b.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Marcas */}
      {brandList.length > 0 && (
        <section className="container-x pb-20 sm:pb-28">
          <SectionHeading eyebrow="Marcas" title="As marcas que fornecemos." />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3" data-reveal="up" data-stagger>
            {brandList.map((b) => (
              <Link
                key={b.slug}
                href={b.href ?? `/marcas#${b.slug}`}
                className="group flex flex-col rounded-[2rem] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <div className="flex h-16 items-center">
                  <BrandLogo b={b} />
                </div>
                {b.badge && <span className="mt-5 self-start rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">{b.badge}</span>}
                <p className="mt-4 flex-1 leading-relaxed text-muted">{b.line}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  {b.href ? `Conhecer a ${b.name}` : "Saber mais"} <ArrowUpRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Setores onde é usada */}
      {relatedSectors.length > 0 && (
        <section className="bg-navy-950 py-20 text-white sm:py-24">
          <div className="container-x">
            <SectionHeading light eyebrow="Onde a usamos" title="Recomendada para estes setores." text="Veja como esta solução se encaixa nas rotinas de cada setor." />
            <ul className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" data-reveal="up" data-stagger>
              {relatedSectors.map((sec) => (
                <li key={sec.slug}>
                  <Link href={`/setores/${sec.slug}`} className="group relative block overflow-hidden rounded-3xl">
                    <div className="relative aspect-[4/3]">
                      <Image src={sec.image} alt="" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="overlay-card absolute inset-0" />
                    </div>
                    <span className="absolute inset-x-4 bottom-4 flex items-center gap-2 font-semibold">
                      <Icon name={sec.icon} className="size-4" /> {sec.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title={`Peça uma proposta de ${s.name.toLowerCase()}.`} href={proposalHref} />

      <section className="container-x pb-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="title-md">Outras soluções</h2>
          <Link href="/solucoes" className="font-semibold text-brand-600 hover:underline">
            Ver todas
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up" data-stagger>
          {others.map((o) => (
            <SolutionCard key={o.slug} s={o} />
          ))}
        </div>
      </section>
    </>
  );
}
