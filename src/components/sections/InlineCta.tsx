import clsx from "clsx";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { SocialIcon } from "@/components/layout/Footer";
import { site } from "@/content/site";

/** Chamada à ação compacta, para o meio das páginas. */
export function InlineCta({
  title,
  text,
  href = "/contactos#proposta",
  label = "Pedir proposta",
  dark,
  className,
}: {
  title: string;
  text?: string;
  href?: string;
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "relative isolate flex flex-col gap-6 overflow-hidden rounded-[2rem] p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10",
        dark ? "bg-navy-950 text-white" : "border border-line bg-white shadow-[0_24px_60px_-40px_rgb(8_52_77/0.35)]",
        className,
      )}
      data-reveal="up"
    >
      <div aria-hidden className={clsx("absolute -top-16 -right-16 -z-10 size-56 rounded-full blur-3xl", dark ? "bg-brand-600/30" : "bg-brand-100")} />
      <div className="max-w-2xl">
        <p className={clsx("font-display text-xl font-bold sm:text-2xl", dark ? "text-white" : "text-navy-900")}>{title}</p>
        {text && <p className={clsx("mt-2 leading-relaxed", dark ? "text-white/70" : "text-muted")}>{text}</p>}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <Button href={href} variant={dark ? "light" : "primary"}>
          {label}
        </Button>
        <a
          href={site.phone.href}
          className={clsx(
            "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors",
            dark ? "border-white/25 text-white hover:bg-white/10" : "border-navy-900/15 text-navy-900 hover:border-brand-600 hover:text-brand-600",
          )}
        >
          <Phone className="size-4" aria-hidden /> Ligar
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar por WhatsApp"
          className="grid size-11 place-items-center rounded-full bg-[#25d366] text-white transition-transform hover:scale-105"
        >
          <SocialIcon name="whatsapp" className="size-5" />
        </a>
      </div>
    </div>
  );
}
