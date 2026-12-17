import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { BrandLogo } from "@/components/sections/cards";
import { Button, Chip, SectionHeading } from "@/components/ui/primitives";
import { brands } from "@/content/brands";
import { getSolution } from "@/content/solutions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Marcas de higiene profissional",
  description:
    "Único distribuidor oficial DINPQ em Portugal. Trabalhamos com Amoos, IPC, Oxy-gen, SIS, Renova, Pampilar, PLA, García de Pou, Darnel Film e a nossa marca própria, HIGPRO.",
  path: "/marcas",
});

export default function MarcasPage() {
  const main = brands.filter((b) => b.points);
  const more = brands.filter((b) => !b.points);
  return (
    <>
      <PageHero
        eyebrow="Marcas"
        title="Marcas de referência, escolhidas por especialistas."
        text="Algumas são pouco conhecidas em Portugal, mas são das melhores no que fazem. Conheça o que as distingue e em que soluções as usamos."
        image="/imagens/banco/quimica.webp"
        crumbs={[{ label: "Marcas", href: "/marcas" }]}
      >
        <Button href="/contactos#proposta" variant="light">
          Pedir proposta
        </Button>
      </PageHero>

      <section className="container-x space-y-6 py-20 sm:py-28">
        {main.map((b, i) => (
          <article
            key={b.slug}
            id={b.slug}
            className={clsx(
              "grid scroll-mt-28 gap-10 overflow-hidden rounded-[2.5rem] p-8 sm:p-12 lg:grid-cols-12 lg:gap-14",
              b.featured ? "bg-brand-gradient text-white" : i % 2 === 0 ? "bg-mist" : "border border-line bg-white",
            )}
            data-reveal="up"
          >
            <div className="lg:col-span-4">
              <div className="inline-flex rounded-2xl bg-white px-6 py-5 shadow-sm">
                <BrandLogo b={b} className="max-h-14" />
              </div>
              {b.badge && <p className="mt-6 inline-flex rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/25">{b.badge}</p>}
              <h2 className={clsx("mt-6 text-2xl font-bold", b.featured && "text-white")}>{b.name}</h2>
              <p className={clsx("mt-2 text-lg leading-relaxed", b.featured ? "text-white/80" : "text-muted")}>{b.line}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {b.solutions.map((slug) => {
                  const s = getSolution(slug);
                  return s ? (
                    <Link
                      key={slug}
                      href={`/solucoes/${slug}`}
                      className={clsx(
                        "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors",
                        b.featured ? "bg-white/15 text-white hover:bg-white/25" : "bg-white text-brand-700 ring-1 ring-line hover:ring-brand-300",
                      )}
                    >
                      {s.name} <ArrowUpRight className="size-3.5 opacity-60" />
                    </Link>
                  ) : null;
                })}
              </div>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8" data-reveal="up" data-stagger>
              {b.points!.map((p) => (
                <li key={p.title} className={clsx("rounded-3xl p-6", b.featured ? "bg-white/10 ring-1 ring-white/15" : "bg-white ring-1 ring-line")}>
                  <h3 className={clsx("font-bold", b.featured && "text-white")}>{p.title}</h3>
                  <p className={clsx("mt-2 text-sm leading-relaxed", b.featured ? "text-white/80" : "text-muted")}>{p.text}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="E ainda" title="Outras marcas com que trabalhamos." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-reveal="up" data-stagger>
            {more.map((b) => (
              <div key={b.slug} id={b.slug} className="flex scroll-mt-28 flex-col rounded-[2rem] bg-white p-8">
                <div className="flex h-16 items-center">
                  <BrandLogo b={b} />
                </div>
                <h3 className="mt-5 text-lg font-bold">{b.name}</h3>
                <p className="mt-1 flex-1 text-muted">{b.line}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.href && <Chip href={b.href}>Conhecer a {b.name}</Chip>}
                  {b.solutions.map((slug) => (
                    <Chip key={slug} href={`/solucoes/${slug}`}>
                      {getSolution(slug)?.name}
                    </Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
