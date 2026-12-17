import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { sectors } from "@/content/sectors";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Setores: soluções de higiene para o seu negócio",
  description:
    "Soluções de higiene e limpeza para instituições sociais, educação, hotelaria, restauração, lavandarias, indústria, indústria alimentar e saúde.",
  path: "/setores",
});

export default function SetoresPage() {
  return (
    <>
      <PageHero
        eyebrow="O seu negócio"
        title="Soluções para cada setor."
        text="Cada setor tem as suas exigências de higiene. Escolha o seu para ver as áreas a que damos mais atenção e o que recomendamos para cada uma."
        image="/imagens/setores/hotelaria-0.webp"
        crumbs={[{ label: "Setores", href: "/setores" }]}
      >
        <Button href="/contactos#proposta" variant="light">
          Pedir proposta
        </Button>
      </PageHero>

      <section className="container-x py-20 sm:py-28">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" data-reveal="up" data-stagger>
          {sectors.map((s, i) => (
            <li key={s.slug} className={i === 0 || i === 4 ? "lg:col-span-2" : ""}>
              <Link href={`/setores/${s.slug}`} className="group shape-drop relative block h-full overflow-hidden">
                <div className="relative aspect-[4/3] h-full min-h-[22rem] lg:aspect-auto">
                  <Image src={s.image} alt={s.name} fill sizes="(min-width:1024px) 66vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                  <div className="overlay-card absolute inset-0" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                  <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <h2 className="text-2xl font-bold text-white sm:text-3xl">{s.name}</h2>
                  <p className="mt-2 max-w-lg text-white/85">{s.short}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-300">
                    Ver soluções <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand title="O seu setor não está na lista?" text="Trabalhamos com empresas e instituições de todo o tipo. Diga-nos o que faz e de que precisa: preparamos uma proposta à medida." />
    </>
  );
}
