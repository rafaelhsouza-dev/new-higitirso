import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { SolutionCard } from "@/components/sections/cards";
import { Button, Chip, SectionHeading } from "@/components/ui/primitives";
import { solutions } from "@/content/solutions";
import { sectors } from "@/content/sectors";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Soluções de higiene profissional",
  description:
    "Papel profissional, química, descartáveis, proteção individual, material de limpeza, máquinas, aromatização e dispensadores para empresas e instituições, num só fornecedor.",
  path: "/solucoes",
});

export default function SolucoesPage() {
  return (
    <>
      <PageHero
        eyebrow="Soluções de higiene"
        title="Tudo para a higiene do seu espaço."
        text="Oito áreas, do papel às máquinas, de marcas de referência. Escolha uma para ver o que inclui, ou comece pelo seu setor."
        image="/imagens/banco/limpeza-luvas.webp"
        crumbs={[{ label: "Soluções", href: "/solucoes" }]}
      >
        <Button href="/contactos#proposta" variant="light">
          Pedir proposta
        </Button>
        <Button href="/setores" variant="ghost-light">
          Ver por setor
        </Button>
      </PageHero>

      <section className="container-x py-20 sm:py-28">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" data-reveal="up" data-stagger>
          {solutions.map((s) => (
            <SolutionCard key={s.slug} s={s} />
          ))}
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Prefere começar pelo seu negócio?"
            title="Veja o que recomendamos para o seu setor."
            text="Para cada setor reunimos as áreas a que damos mais atenção e as soluções certas para cada uma."
          />
          <div className="flex flex-wrap gap-2.5" data-reveal="up">
            {sectors.map((s) => (
              <Chip key={s.slug} href={`/setores/${s.slug}`}>
                {s.name}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
