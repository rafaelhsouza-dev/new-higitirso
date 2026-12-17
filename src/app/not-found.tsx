import { Button } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="bg-brand-gradient relative isolate flex min-h-[80vh] items-center pt-28 text-white">
      <div className="grain absolute inset-0 -z-10 opacity-30" />
      <div className="container-x max-w-2xl text-center">
        <p className="font-display text-8xl font-extrabold text-white/20">404</p>
        <h1 className="title-lg mt-2 text-white">Esta página não existe.</h1>
        <p className="mt-4 text-lg text-white/80">Pode ter mudado de sítio. Comece pelas nossas soluções ou fale connosco.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="light">
            Página inicial
          </Button>
          <Button href="/solucoes" variant="ghost-light">
            Soluções
          </Button>
        </div>
      </div>
    </section>
  );
}
