"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/content/site";
import { SocialIcon } from "./Footer";

/** Barra fixa de contacto no telemóvel; aparece depois do primeiro ecrã. */
export function MobileCtaBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname.startsWith("/contactos")) return null;

  return (
    <>
      {/* Espaço para a barra não tapar o fim do rodapé */}
      <div className="h-20 lg:hidden" aria-hidden />
      <div
        className={clsx(
          "fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-full bg-navy-950/95 p-1.5 shadow-2xl shadow-navy-950/40 ring-1 ring-white/10 backdrop-blur-md transition-all duration-500 lg:hidden",
          show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[150%] opacity-0",
        )}
      >
        <a href={site.phone.href} className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white">
          <Phone className="size-4" aria-hidden /> Ligar
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar por WhatsApp"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white"
        >
          <SocialIcon name="whatsapp" className="size-5" />
        </a>
        <Link
          href="/contactos#proposta"
          className="ml-auto inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-navy-900"
        >
          Pedir proposta <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </>
  );
}
