import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { SectorExplorer } from "@/components/sections/SectorExplorer";
import { CtaBand } from "@/components/sections/CtaBand";
import { InlineCta } from "@/components/sections/InlineCta";
import { BrandsShowcase, PostCard, SolutionCard } from "@/components/sections/cards";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { solutions } from "@/content/solutions";
import { sectors } from "@/content/sectors";
import { services } from "@/content/company";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Higiene e limpeza profissional para empresas",
    description:
      "Fornecemos, instalamos e acompanhamos tudo o que mantém empresas e instituições limpas e seguras: química, papel, descartáveis, EPI, máquinas, aromatização e doseadores automáticos. +1000 clientes em Portugal.",
    path: "/",
  }),
  title: { absolute: "Higitirso | Higiene e limpeza profissional para empresas e instituições" },
};

const offer = [
  { icon: "FlaskConical", title: "Soluções de higiene", text: "Oito áreas de produto, do papel às máquinas, de marcas de referência e numa só encomenda.", href: "/solucoes" },
  { icon: "Factory", title: "O seu negócio", text: "Cada setor tem os seus desafios. Mostramos o que recomendamos para o seu espaço.", href: "/setores" },
  { icon: "Wrench", title: "Serviços", text: "Doseamento automático, apoio técnico, entrega e reposição e documentação técnica.", href: "/servicos" },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* Quem somos / A nossa história */}
      <section className="container-x grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
        <div className="relative" data-reveal="left">
          <div className="shape-drop relative aspect-[5/6] overflow-hidden">
            <div className="absolute -inset-y-[10%] inset-x-0" data-parallax="0.18">
              <Image src="/imagens/banco/armazem-novo.webp" alt="Armazém de distribuição com equipas a preparar encomendas" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="absolute -right-3 -bottom-8 w-56 rounded-3xl bg-white p-5 shadow-2xl shadow-navy-900/15 sm:-right-8 sm:w-64" data-reveal="up" data-delay="0.3">
            <p className="font-display text-4xl font-extrabold text-brand-600">2023</p>
            <p className="mt-1 text-sm leading-snug text-muted">Nascemos em Santo Tirso. Hoje entregamos em todo o país.</p>
          </div>
          <div className="absolute -top-6 -left-6 -z-10 size-40 rounded-full bg-brand-100 blur-2xl" aria-hidden />
        </div>
        <div>
          <SectionHeading eyebrow="A nossa história" title="Mais do que um fornecedor: especialistas em higiene profissional." />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted" data-reveal="up">
            <p>
              Nascemos em 2023, em Santo Tirso, com um pequeno armazém e a ambição de crescer no setor da higiene profissional. Em apenas três anos,
              conquistámos a confiança de mais de 1000 clientes, alcançámos 2000 m² de armazenagem entre o Porto e Lisboa e expandimos a nossa presença a todo o país.
            </p>
            <p>Conhecemos os produtos que comercializamos, compreendemos as necessidades de cada setor e respondemos pelo que fornecemos.</p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2" data-reveal="up" data-stagger>
            {["Único distribuidor oficial DINPQ", "HIGPRO, a nossa marca própria", "Doseadores instalados sem custos", "Uma encomenda, uma fatura"].map((t) => (
              <li key={t} className="flex items-center gap-3 font-medium text-navy-900">
                <span className="grid size-6 place-items-center rounded-full bg-brand-100 text-brand-600">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10" data-reveal="up">
            <Button href="/empresa">Conhecer a nossa história</Button>
          </div>
        </div>
      </section>

      {/* O que oferecemos: o ponto de partida para toda a informação */}
      <section className="relative bg-mist py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="A solução certa faz toda a diferença" title="O que oferecemos" />
          <div className="mt-14 grid gap-6 md:grid-cols-3" data-reveal="up" data-stagger>
            {offer.map((o) => (
              <Link
                key={o.href}
                href={o.href}
                className="group relative overflow-hidden rounded-[2rem] border border-line bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl hover:shadow-brand-600/15 sm:p-10"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-600 to-brand-400 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="grid size-16 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors duration-500 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={o.icon} className="size-7" />
                </span>
                <h3 className="mt-8 text-2xl font-bold">{o.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{o.text}</p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-600">
                  Saiba mais <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Soluções */}
      <section className="container-x py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Soluções de higiene"
            title="Uma encomenda, uma fatura, tudo o que o seu espaço precisa."
            text="Papel, química, descartáveis, EPI, material de limpeza, máquinas, aromatização e dispensadores, num só fornecedor."
          />
          <div data-reveal="up" className="shrink-0">
            <Button href="/solucoes" variant="outline">
              Ver todas as soluções
            </Button>
          </div>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up" data-stagger>
          {solutions.map((s, i) => (
            <SolutionCard key={s.slug} s={s} className={i % 2 === 1 ? "lg:translate-y-10" : ""} />
          ))}
        </div>
      </section>

      {/* Setores */}
      <section className="relative overflow-hidden bg-mist py-24 sm:py-32 lg:mt-10">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="O seu negócio"
              title="Conhecemos os desafios do seu setor."
              text="Cada setor tem as suas exigências de higiene. Escolha o seu e veja as áreas a que damos mais atenção e as soluções que recomendamos."
            />
            <div data-reveal="up" className="shrink-0">
              <Button href="/setores" variant="outline">
                Ver todos os setores
              </Button>
            </div>
          </div>
          <SectorExplorer items={sectors.map(({ slug, name, short, icon, image }) => ({ slug, name, short, icon, image }))} />
          <InlineCta
            className="mt-14"
            title="Fale com um especialista no seu setor."
            text="Diga-nos o tipo de espaço e as rotinas de limpeza. Preparamos uma proposta com os produtos e as quantidades certas."
          />
        </div>
      </section>

      {/* Serviços em destaque (doseadores e apoio técnico) */}
      <section className="container-x grid items-center gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 lg:order-2">
          <div className="relative" data-reveal="right">
            <div className="shape-drop-r relative aspect-[4/3.4] overflow-hidden">
              <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.2">
                <Image src={services[0].image} alt={services[0].imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="absolute -bottom-8 left-6 rounded-3xl bg-navy-900 px-6 py-5 text-white shadow-2xl sm:left-10" data-reveal="up" data-delay="0.3">
              <p className="text-sm text-white/70">Instalação e manutenção</p>
              <p className="font-display text-2xl font-extrabold">Sem custos adicionais</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Serviços"
            title="Instalamos, acompanhamos e repomos."
            text="Conhecemos os produtos por dentro e respondemos pelo que fornecemos. Cada lavagem leva a dose certa: menos desperdício e o mesmo resultado todos os dias."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2" data-reveal="up" data-stagger>
            {services.map((s) => (
              <li key={s.id}>
                <Link href={`/servicos#${s.id}`} className="group flex h-full gap-4 rounded-3xl border border-line p-5 transition-colors hover:border-brand-300 hover:bg-brand-50">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={s.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{s.title}</span>
                    <span className="mt-1 block text-sm text-muted">{s.lead}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Marcas */}
      <section className="bg-mist py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Grandes marcas, um só parceiro" title="Marcas com que trabalhamos" className="mb-14" />
          <BrandsShowcase />
        </div>
      </section>

      {/* Blog */}
      <section className="container-x py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Blog" title="Novidades e guias práticos." text="Novos produtos e conselhos de higiene profissional, escritos por quem trabalha com eles todos os dias." />
          <div data-reveal="up" className="shrink-0">
            <Button href="/blog" variant="outline">
              Ver todos os artigos
            </Button>
          </div>
        </div>
        <div className="mt-14 grid gap-10 md:grid-cols-3" data-reveal="up" data-stagger>
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <CtaBand title="Trabalhamos para o sucesso do seu negócio." />
    </>
  );
}
