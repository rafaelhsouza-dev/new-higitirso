import { Button, SplitTitle, Wave } from "@/components/ui/primitives";
import { StatsStrip } from "@/components/sections/cards";

export function HomeHero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 pt-32 pb-28 text-white sm:pb-36" data-immediate>
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -inset-y-[10%] inset-x-0" data-parallax="0.3">
          <video
            className="size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/homepage.webp"
            aria-hidden
          >
            <source src="/videos/homepage-480.mp4" type="video/mp4" media="(max-width: 767px)" />
            <source src="/videos/homepage.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="overlay-brand absolute inset-0" />
        <div className="grain absolute inset-0 opacity-30" />
      </div>

      <div className="container-x flex flex-1 items-center">
        <div className="max-w-3xl py-10">
          <p className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white/90 ring-1 ring-white/20 backdrop-blur-sm" data-reveal="fade">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-300 opacity-60" />
              <span className="relative size-2 rounded-full bg-brand-300" />
            </span>
            Especialistas em higiene profissional
          </p>
          <SplitTitle text="Higiene profissional, de Santo Tirso para todo o país." highlight="para todo o país." className="text-[2.2rem] leading-[1.06] font-extrabold text-white sm:text-5xl lg:text-[3.75rem]" />
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" data-reveal="up" data-delay="0.5">
            Fornecemos, instalamos e acompanhamos tudo o que mantém empresas e instituições limpas e seguras. Um só parceiro, que conhece os desafios do seu setor.
          </p>
          <div className="mt-10 flex flex-wrap gap-3" data-reveal="up" data-delay="0.65">
            <Button href="/contactos#proposta" variant="light">
              Pedir proposta
            </Button>
            <Button href="/setores" variant="ghost-light">
              Encontrar soluções para o meu setor
            </Button>
          </div>
        </div>
      </div>

      {/* Números: dentro do hero, visíveis desde o primeiro ecrã */}
      <div className="container-x" aria-label="A Higitirso em números">
        <StatsStrip variant="glass" />
      </div>
      <Wave />
    </section>
  );
}
