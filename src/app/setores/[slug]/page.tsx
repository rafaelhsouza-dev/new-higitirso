import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight, Gauge } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { InlineCta } from "@/components/sections/InlineCta";
import { Button, Chip, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { getSector, sectors } from "@/content/sectors";
import { linkForItem, solutionsForSector } from "@/content/links";
import { site } from "@/content/site";
import { JsonLd, pageMetadata, serviceLd } from "@/lib/seo";

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/setores/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSector(slug);
  if (!s) return {};
  return pageMetadata({ title: `Higiene profissional para ${s.name.toLowerCase()}`, description: `${s.title} ${s.short}`, path: `/setores/${s.slug}`, image: s.image });
}

const whyIcons = ["Users", "Wrench", "Truck", "FileText"];

/** Imagem de apoio para as áreas que ainda não têm fotografia própria. */
function areaImage(title: string) {
  const t = title.toLowerCase();
  if (t.includes("especializad")) return "/imagens/setores/lavandaria-4.webp";
  if (t.includes("cozinha") || t.includes("equipamentos e utens")) return "/imagens/ambiente/restauracao.webp";
  if (t.includes("lavandaria") || t.includes("têxte") || t.includes("tecidos") || t.includes("nódoas")) return "/imagens/faixas/lavandaria.webp";
  if (t.includes("detergentes")) return "/imagens/setores/lavandaria.webp";
  if (t.includes("resíduos") || t.includes("descartáveis")) return "/imagens/banco/descartaveis.webp";
  if (t.includes("proteção") || t.includes("colaboradores") || t.includes("profissionais")) return "/imagens/banco/protecao.webp";
  return "/imagens/banco/limpeza-luvas.webp";
}

export default async function SetorPage({ params }: PageProps<"/setores/[slug]">) {
  const { slug } = await params;
  const s = getSector(slug);
  if (!s) notFound();
  const recommended = solutionsForSector(s);
  const idx = sectors.indexOf(s);
  const others = [1, 2, 3, 4].map((n) => sectors[(idx + n) % sectors.length]);
  const proposalHref = `/contactos?setor=${s.slug}#proposta`;

  return (
    <>
      <JsonLd data={serviceLd(`Higiene profissional para ${s.name.toLowerCase()}`, s.intro, `/setores/${s.slug}`, s.name)} />
      <PageHero
        eyebrow={`Setor · ${s.name}`}
        icon={s.icon}
        title={s.title}
        text={s.short}
        image={s.image}
        imageAlt={s.name}
        crumbs={[
          { label: "Setores", href: "/setores" },
          { label: s.name, href: `/setores/${s.slug}` },
        ]}
      >
        <Button href={proposalHref} variant="light">
          Pedir proposta
        </Button>
        <Button href="#areas" variant="ghost-light" icon="none">
          Ver as nossas soluções
        </Button>
      </PageHero>

      {/* Introdução */}
      <section className="container-x grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow={s.name} title="Os desafios que conhecemos." />
          <p className="mt-6 text-lg leading-relaxed text-muted" data-reveal="up">
            {s.intro}
          </p>
          <div className="mt-8" data-reveal="up">
            <p className="mb-3 text-sm font-semibold text-navy-900">Soluções que recomendamos:</p>
            <div className="flex flex-wrap gap-2">
              {recommended.map((r) => (
                <Chip key={r.slug} href={`/solucoes/${r.slug}`}>
                  {r.name}
                </Chip>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal="up">
            <Button href={proposalHref}>Pedir proposta</Button>
            <Button href={site.phone.href} variant="outline" icon="none">
              Ligar {site.phone.display}
            </Button>
          </div>
        </div>
        <div className="shape-drop-r relative aspect-[5/4] overflow-hidden" data-reveal="right">
          <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.2">
            <Image src={[...s.areas].reverse().find((a) => a.image)?.image ?? s.image} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Áreas: alternadas */}
      <section id="areas" className="scroll-mt-28 bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="O que recomendamos" title="As áreas a que damos mais atenção." text="E as soluções que fornecemos para cada uma. Toque numa solução para saber mais." />
          <div className="mt-16 space-y-6">
            {s.areas.map((a, i) => {
              const isSpecial = a.title === "Soluções especializadas";
              const img = a.image ?? areaImage(a.title);
              return (
                <article
                  key={a.title}
                  className={clsx(
                    "grid items-center gap-8 overflow-hidden rounded-[2.5rem] bg-white p-5 sm:p-6 lg:grid-cols-2 lg:gap-14",
                    isSpecial && "bg-navy-950! text-white",
                  )}
                  data-reveal="up"
                >
                  <div className={clsx("relative aspect-[16/11] overflow-hidden rounded-[2rem]", i % 2 === 1 && "lg:order-2")}>
                    <div className="absolute -inset-y-[10%] inset-x-0" data-parallax="0.12">
                      <Image src={img} alt={a.title} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
                    </div>
                    {isSpecial && (
                      <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy-900">
                        <Gauge className="size-4 text-brand-600" /> Instalação e manutenção gratuitas
                      </span>
                    )}
                  </div>
                  <div className="px-2 pb-4 lg:px-4 lg:py-6">
                    <h3 className={clsx("title-md", isSpecial && "text-white")}>{a.title}</h3>
                    <p className={clsx("mt-4 text-lg leading-relaxed", isSpecial ? "text-white/75" : "text-muted")}>{a.text}</p>
                    <p className={clsx("mt-7 mb-3 text-xs font-semibold tracking-[0.15em] uppercase", isSpecial ? "text-brand-300" : "text-brand-600")}>Soluções Higitirso</p>
                    <ul className="flex flex-wrap gap-2">
                      {a.items.map((item) => {
                        const href = linkForItem(item);
                        return (
                          <li key={item}>
                            {href ? (
                              <Link
                                href={href}
                                className={clsx(
                                  "group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                                  isSpecial ? "bg-white/10 text-white hover:bg-white/20" : "bg-brand-50 text-brand-700 hover:bg-brand-600 hover:text-white",
                                )}
                              >
                                {item}
                                <ArrowUpRight className="size-3.5 opacity-60" aria-hidden />
                              </Link>
                            ) : (
                              <span className="inline-flex rounded-full bg-brand-50 px-3.5 py-1.5 text-sm text-brand-700">{item}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                    <Link
                      href={`/contactos?setor=${s.slug}&area=${encodeURIComponent(a.title)}#proposta`}
                      className={clsx(
                        "group mt-8 inline-flex items-center gap-2 font-semibold",
                        isSpecial ? "text-brand-300 hover:text-white" : "text-navy-900 hover:text-brand-600",
                      )}
                    >
                      {isSpecial ? "Pedir visita técnica" : "Pedir proposta para esta área"}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          <InlineCta
            className="mt-10"
            title="Não sabe por onde começar?"
            text="Conte-nos como funciona o seu espaço e indicamos os produtos, os formatos e as quantidades certas para o seu dia a dia."
            href={proposalHref}
            label="Falar com um especialista"
          />
        </div>
      </section>

      {/* Porquê connosco */}
      <section className="container-x py-20 sm:py-28">
        <SectionHeading align="center" eyebrow="Porquê a Higitirso" title="Porquê connosco?" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up" data-stagger>
          {s.why.map((w, i) => (
            <div key={w.title} className="rounded-[2rem] border border-line p-8 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <Icon name={whyIcons[i]} className="size-7" />
              </span>
              <h3 className="mt-6 text-lg font-bold">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{w.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3" data-reveal="up">
          <Button href={proposalHref}>Pedir proposta</Button>
          <Button href="/servicos" variant="outline">
            Conhecer os serviços
          </Button>
        </div>
      </section>

      <CtaBand
        title={`${s.name}: peça uma proposta.`}
        text={`Diga-nos o tipo de espaço, os produtos que usa e as quantidades habituais. Ligue-nos para ${site.phone.display} ou envie o pedido.`}
        href={proposalHref}
      />

      <section className="container-x pb-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 className="title-md">Outros setores</h2>
          <Link href="/setores" className="font-semibold text-brand-600 hover:underline">
            Ver todos
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4" data-reveal="up" data-stagger>
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/setores/${o.slug}`} className="group relative block overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/3]">
                  <Image src={o.image} alt="" fill sizes="(min-width:1024px) 22vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="overlay-card absolute inset-0" />
                </div>
                <span className="absolute inset-x-4 bottom-4 flex items-center gap-2 font-semibold text-white">
                  <Icon name={o.icon} className="size-4" /> {o.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
