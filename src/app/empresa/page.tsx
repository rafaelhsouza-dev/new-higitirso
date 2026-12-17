import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatsStrip } from "@/components/sections/cards";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { mission, pillars, timeline, values } from "@/content/company";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Empresa: especialistas em higiene profissional",
  description:
    "A Higitirso nasceu em 2023, em Santo Tirso. Hoje tem mais de 1000 clientes, 2000 m² de armazenagem entre o Porto e Lisboa, é o único distribuidor oficial DINPQ em Portugal e tem marca própria, a HIGPRO.",
  path: "/empresa",
  image: "/imagens/banco/empresa-equipa-armazem.webp",
});

export default function EmpresaPage() {
  return (
    <>
      <PageHero
        eyebrow="A empresa"
        title="Higiene profissional é tudo o que fazemos."
        text="A Higitirso nasceu em 2023, em Santo Tirso, para fornecer escolas, lares, hospitais e empresas com produtos profissionais e um acompanhamento a sério. Hoje entregamos em todo o país."
        image="/imagens/banco/empresa-equipa-armazem.webp"
        imageAlt="Equipa da área logística a conversar no armazém"
        crumbs={[{ label: "Empresa", href: "/empresa" }]}
      />

      {/* Quem somos: colagem de imagens */}
      <section className="container-x grid items-center gap-16 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading eyebrow="Quem somos" title="+1000 clientes confiam em nós." />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted" data-reveal="up">
            <p>
              Começámos em 2023, com um pequeno armazém em Santo Tirso e uma forte aposta na proximidade com os nossos clientes. Desde o primeiro dia, o nosso
              crescimento assenta em três pilares: a qualidade dos produtos, a capacidade de resposta e um acompanhamento próximo e especializado.
            </p>
            <p>
              Hoje, contamos com mais de 1000 clientes em Portugal, distribuídos por setores como instituições sociais, educação, hotelaria, restauração e indústria.
              Dispomos de 2000 m² de armazenagem entre o Porto e Lisboa, somos o único distribuidor oficial da DINPQ em Portugal e, em 2025, lançámos a HIGPRO,
              a nossa marca própria de química profissional.
            </p>
            <p>
              Mais do que fornecedores, somos especialistas em higiene profissional. Conhecemos os produtos que comercializamos, compreendemos as necessidades de
              cada setor e trabalhamos diariamente para proporcionar soluções eficazes, adequadas e economicamente eficientes.
            </p>
          </div>
        </div>
        <div className="relative h-[30rem] sm:h-[36rem]">
          <div className="shape-drop absolute top-0 left-0 h-[78%] w-[68%] overflow-hidden" data-reveal="left">
            <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.18">
              <Image src="/imagens/banco/armazem.webp" alt="Armazém com estantes de produtos de higiene" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="shape-drop-r absolute right-0 bottom-0 h-[58%] w-[52%] overflow-hidden ring-8 ring-white" data-reveal="up" data-delay="0.2">
            <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.3">
              <Image src="/imagens/banco/reuniao.webp" alt="Equipa em reunião com um cliente" fill sizes="30vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute right-[8%] top-[8%] rounded-3xl bg-navy-900 px-6 py-5 text-white shadow-2xl" data-reveal="scale" data-delay="0.35">
            <p className="font-display text-4xl font-extrabold">2000 m²</p>
            <p className="text-sm text-white/70">de armazenagem entre Porto e Lisboa</p>
          </div>
        </div>
      </section>

      <section className="container-x pb-8" aria-label="A Higitirso em números">
        <StatsStrip />
      </section>

      {/* Linha do tempo */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Linha do tempo" title="Três anos a crescer." />
          <ol className="relative mx-auto mt-16 max-w-4xl">
            <span className="absolute top-0 bottom-0 left-6 w-0.5 bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden>
              <span className="absolute inset-0 origin-top bg-gradient-to-b from-brand-600 to-brand-400" data-progress />
            </span>
            {timeline.map((t, i) => (
              <li key={t.year + t.title} className="relative grid gap-4 pb-12 pl-16 last:pb-0 md:grid-cols-2 md:gap-16 md:pl-0">
                <span className="absolute top-1 left-6 grid size-5 -translate-x-1/2 place-items-center rounded-full bg-white ring-4 ring-brand-500 md:left-1/2" aria-hidden />
                <div className={i % 2 === 0 ? "md:text-right" : "md:order-2"} data-reveal={i % 2 === 0 ? "left" : "right"}>
                  <p className="font-display text-5xl font-extrabold text-brand-600/90">{t.year}</p>
                </div>
                <div className={i % 2 === 0 ? "" : "md:order-1 md:text-right"} data-reveal={i % 2 === 0 ? "right" : "left"}>
                  <div className="rounded-3xl border border-line bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-bold">{t.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Missão, visão e compromisso */}
      <section className="relative isolate overflow-hidden bg-navy-950 py-24 text-white sm:py-32">
        <div className="grain absolute inset-0 -z-10 opacity-25" />
        <div className="absolute -top-40 -right-40 -z-10 size-[36rem] rounded-full bg-brand-600/30 blur-3xl" aria-hidden />
        <div className="container-x">
          <SectionHeading light eyebrow="Missão, visão e compromisso" title="O que nos move?" />
          <div className="mt-14 grid gap-5 md:grid-cols-3" data-reveal="up" data-stagger>
            {mission.map((m) => (
              <div key={m.title} className="rounded-[2rem] bg-white/[0.06] p-8 ring-1 ring-white/10 backdrop-blur transition-colors hover:bg-white/10 sm:p-10">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-500 text-white">
                  <Icon name={m.icon} className="size-6" />
                </span>
                <h3 className="mt-8 text-2xl font-bold text-white">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="container-x grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="shape-leaf relative aspect-[4/5] overflow-hidden" data-reveal="left">
            <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.2">
              <Image src="/imagens/banco/limpeza-luvas.webp" alt="Profissional a higienizar uma superfície" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="Valores" title="A forma como trabalhamos." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2" data-reveal="up" data-stagger>
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl bg-mist p-7">
                <Icon name={v.icon} className="size-7 text-brand-600" />
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Porquê a Higitirso */}
      <section className="bg-mist py-24 sm:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Porquê a Higitirso" title="Especialistas, não armazenistas." text="Conhecemos os produtos por dentro e respondemos pelo que fornecemos." />
            <div data-reveal="up" className="shrink-0">
              <Button href="/servicos" variant="outline">
                Ver os nossos serviços
              </Button>
            </div>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up" data-stagger>
            {pillars.map((p) => (
              <div key={p.title} className="rounded-[2rem] bg-white p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={p.icon} className="size-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onde estamos */}
      <section className="container-x py-24 sm:py-32">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-line lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-16" data-reveal="up">
            <p className="eyebrow mb-4">Onde estamos</p>
            <h2 className="title-lg">De Santo Tirso para todo o país.</h2>
            <p className="lead mt-5">
              Estamos em Santo Tirso, no distrito do Porto, com armazenagem entre o Porto e Lisboa, e entregamos em todo o Portugal Continental. Para as ilhas ou
              para fora de Portugal, fale connosco.
            </p>
            <address className="mt-8 flex gap-3 text-lg not-italic text-navy-900">
              <MapPin className="mt-1 size-5 shrink-0 text-brand-600" aria-hidden />
              <span>
                {site.address.street}
                <br />
                {site.address.postalCode} {site.address.city}, Portugal
              </span>
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={site.address.mapUrl} external icon="up">
                Ver no mapa
              </Button>
              <Button href="/contactos" variant="outline">
                Contactos
              </Button>
            </div>
          </div>
          <Link href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="group relative min-h-[20rem] overflow-hidden" aria-label="Abrir a morada no Google Maps">
            <Image src="/imagens/banco/entregas.webp" alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            <div className="overlay-brand absolute inset-0 opacity-60" />
            <span className="absolute right-6 bottom-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900">
              Entregamos em todo o Continente <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
