import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button, SectionHeading } from "@/components/ui/primitives";
import { higpro } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "HIGPRO: química profissional com a marca Higitirso",
  description:
    "HIGPRO é a marca própria da Higitirso: detergentes para loiça, desengordurantes, multiusos, lavandaria e higiene das mãos, em embalagens de 5 litros.",
  path: "/higpro",
  image: "/imagens/higitirso/higpro-gama.webp",
});

export default function HigproPage() {
  return (
    <>
      <PageHero
        eyebrow="Marca própria"
        title="Química profissional com a marca HIGPRO."
        text="Detergentes para loiça, desengordurantes, multiusos, produtos de lavandaria e higiene das mãos, em embalagens de 5 litros."
        image="/imagens/banco/quimica.webp"
        crumbs={[
          { label: "Marcas", href: "/marcas" },
          { label: "HIGPRO", href: "/higpro" },
        ]}
      >
        <Button href="/contactos?marca=higpro#proposta" variant="light">
          Pedir proposta HIGPRO
        </Button>
      </PageHero>

      <section className="container-x grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="relative rounded-[2.5rem] bg-mist p-8" data-reveal="left">
          <div className="relative aspect-[3/2]">
            <Image src="/imagens/higitirso/higpro-gama.webp" alt="Gama de produtos HIGPRO em embalagens de 5 litros" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-contain" />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow="Porquê uma marca própria?" title="O que os nossos clientes usam todos os dias, com a nossa assinatura." />
          <p className="lead mt-6" data-reveal="up">
            Conhecemos o que os nossos clientes usam todos os dias. Com a HIGPRO, oferecemos esses produtos com qualidade profissional e um preço mais justo por
            utilização. Por ser uma marca nossa, conhecemos cada produto do primeiro ao último litro e dizemos-lhe qual usar em cada superfície e como o dosear.
          </p>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Gama de produtos" title="Cinco famílias, para o dia a dia." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5" data-reveal="up" data-stagger>
            {higpro.families.map((f) => (
              <article key={f.title} className="group flex flex-col overflow-hidden rounded-[2rem] bg-white">
                <div className="relative aspect-square bg-white">
                  <Image src={f.image} alt={`HIGPRO ${f.title}`} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-contain p-6 transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col border-t border-line p-6">
                  <h3 className="text-lg font-bold">{f.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{f.text}</p>
                  <p className="mt-4 text-xs font-semibold tracking-wide text-brand-600 uppercase">Formato · 5 litros</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Quer experimentar a HIGPRO?" text="Indique os produtos que usa hoje: dizemos-lhe o equivalente HIGPRO para cada um e as quantidades habituais." href="/contactos?marca=higpro#proposta" />
    </>
  );
}
