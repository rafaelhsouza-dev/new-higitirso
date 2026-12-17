import Image from "next/image";
import { Check } from "lucide-react";
import clsx from "clsx";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { InlineCta } from "@/components/sections/InlineCta";
import { Faq } from "@/components/sections/Faq";
import { Button, Chip, SectionHeading } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { faqs, services } from "@/content/company";
import { sectors } from "@/content/sectors";
import { site } from "@/content/site";
import { JsonLd, pageMetadata, serviceLd } from "@/lib/seo";

const serviceCta: Record<string, string> = {
  doseamento: "Pedir visita técnica",
  "apoio-tecnico": "Falar com um técnico",
  entregas: "Pedir proposta de fornecimento",
  documentacao: "Pedir fichas técnicas",
};

export const metadata = pageMetadata({
  title: "Serviços: doseamento, apoio técnico e reposição",
  description:
    "Instalação e manutenção gratuitas de doseadores automáticos para lavandaria e loiça, apoio técnico e aconselhamento, entrega e reposição em todo o Continente e documentação técnica para HACCP.",
  path: "/servicos",
  image: "/imagens/setores/lavandaria-4.webp",
});

export default function ServicosPage() {
  return (
    <>
      {services.map((s) => (
        <JsonLd key={s.id} data={serviceLd(s.title, s.text, `/servicos#${s.id}`)} />
      ))}
      <PageHero
        eyebrow="Serviços"
        title="Instalamos, acompanhamos e repomos."
        text="Mais do que vender produtos, garantimos que funcionam no seu espaço: na dose certa, com apoio técnico e sem falhas no abastecimento."
        image="/imagens/setores/lavandaria-4.webp"
        imageAlt="Sistema de doseamento automático"
        crumbs={[{ label: "Serviços", href: "/servicos" }]}
      >
        <Button href="/contactos?servico=doseamento#proposta" variant="light">
          Pedir visita técnica
        </Button>
        <Button href={site.phone.href} variant="ghost-light" icon="none">
          Ligar {site.phone.display}
        </Button>
      </PageHero>

      <section className="container-x space-y-24 py-20 sm:space-y-32 sm:py-28">
        {services.map((s, i) => (
          <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className={clsx("relative", i % 2 === 1 && "lg:order-2")} data-reveal={i % 2 === 1 ? "right" : "left"}>
              <div className={clsx("relative aspect-[5/4] overflow-hidden", i % 2 === 1 ? "shape-drop-r" : "shape-drop")}>
                <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.2">
                  <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
              <span className="absolute -top-5 -left-3 grid size-20 place-items-center rounded-3xl bg-brand-600 text-white shadow-xl shadow-brand-600/30 sm:-left-5">
                <Icon name={s.icon} className="size-9" />
              </span>
            </div>
            <div>
              <p className="eyebrow mb-4" data-reveal="fade">
                {s.lead}
              </p>
              <h2 className="title-lg" data-reveal="up">
                {s.title}
              </h2>
              <p className="lead mt-5" data-reveal="up">
                {s.text}
              </p>
              <ul className="mt-8 space-y-3" data-reveal="up" data-stagger>
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-3 font-medium text-navy-900">
                    <span className="grid size-6 place-items-center rounded-full bg-brand-100 text-brand-600">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {it}
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3" data-reveal="up">
                <Button href={`/contactos?servico=${s.id}#proposta`}>{serviceCta[s.id] ?? "Pedir proposta"}</Button>
                <Button href={site.phone.href} variant="outline" icon="none">
                  Ligar {site.phone.display}
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <div className="container-x pb-20 sm:pb-28">
        <InlineCta
          dark
          title="Quer ver como funciona no seu espaço?"
          text="Fazemos uma visita técnica, avaliamos as rotinas do seu espaço e propomos a solução certa."
          href="/contactos?servico=doseamento#proposta"
          label="Pedir visita técnica"
        />
      </div>

      <section className="bg-mist py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading eyebrow="Em todos os setores" title="Serviços pensados para o seu dia a dia." text="Veja como os aplicamos às rotinas de cada setor." />
          <div className="flex flex-wrap gap-2.5" data-reveal="up">
            {sectors.map((s) => (
              <Chip key={s.slug} href={`/setores/${s.slug}`}>
                {s.name}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 sm:py-28">
        <SectionHeading align="center" eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Faq items={faqs} className="mx-auto mt-12 max-w-3xl" />
      </section>

      <CtaBand />
    </>
  );
}
