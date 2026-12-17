import Image from "next/image";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { site } from "@/content/site";

export function CtaBand({
  title = "Diga-nos o que precisa.",
  text = "Conte-nos o tipo de espaço, os produtos que usa e as quantidades habituais. Respondemos no próprio dia com uma proposta à medida.",
  href = "/contactos#proposta",
}: {
  title?: string;
  text?: string;
  href?: string;
}) {
  return (
    <section className="container-x py-20 sm:py-28">
      <div className="bg-brand-gradient shape-drop relative isolate overflow-hidden px-7 py-14 text-white sm:px-14 sm:py-20" data-reveal="scale">
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 overflow-hidden lg:block">
          <div className="absolute -inset-y-[15%] inset-x-0" data-parallax="0.2">
            <Image src="/imagens/banco/limpeza-luvas.webp" alt="" fill sizes="50vw" className="object-cover opacity-35 mix-blend-luminosity" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0e5f7e] via-transparent to-transparent" />
        </div>
        <div className="grain absolute inset-0 -z-10 opacity-30" />
        <div className="max-w-xl">
          <p className="eyebrow mb-4 text-brand-300!">Fale connosco</p>
          <h2 className="title-lg text-white">{title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/80">{text}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={href} variant="light">
              Pedir proposta
            </Button>
            <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-white hover:text-brand-300">
              <Phone className="size-4" aria-hidden /> {site.phone.display}
            </a>
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full px-4 py-3 font-semibold text-white hover:text-brand-300">
              <Mail className="size-4" aria-hidden /> {site.email}
            </a>
          </div>
          <p className="mt-3 text-xs text-white/55">{site.phone.note}</p>
        </div>
      </div>
    </section>
  );
}
