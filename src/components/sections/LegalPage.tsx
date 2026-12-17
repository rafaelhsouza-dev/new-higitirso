import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

export function LegalPage({ title, text, path, updated, children }: { title: string; text: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Informação legal" title={title} text={text} image="/imagens/banco/armazem.webp" crumbs={[{ label: title, href: path }]} />
      <section className="container-x max-w-3xl py-16 sm:py-24">
        <p className="mb-10 text-sm text-muted">Última atualização: {updated}.</p>
        <div className="space-y-5 text-lg leading-relaxed text-ink/85 [&_a]:font-semibold [&_a]:text-brand-600 [&_a:hover]:underline [&_h2]:pt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </section>
    </>
  );
}
