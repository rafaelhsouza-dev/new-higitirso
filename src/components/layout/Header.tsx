"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { sectors } from "@/content/sectors";
import { Icon } from "@/components/ui/Icon";

type MenuKey = "solucoes" | "setores" | null;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Fecha menus quando a rota muda (ajuste de estado no render, sem efeito).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(null);
    setMobile(false);
  }

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobile]);

  const solid = scrolled || open !== null || mobile;
  const enter = (key: MenuKey) => {
    clearTimeout(closeTimer.current);
    setOpen(key);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          solid
            ? "bg-white/95 shadow-[0_10px_40px_-20px_rgb(8_52_77/0.35)] backdrop-blur-xl"
            : "bg-transparent",
        )}
      >
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
        >
          Saltar para o conteúdo
        </a>
        <div
          className={clsx(
            "container-x flex items-center justify-between transition-all duration-500",
            solid ? "h-[4.5rem]" : "h-24",
          )}
        >
          <Link
            href="/"
            className="relative z-10 shrink-0"
            aria-label="Higitirso – página inicial"
          >
            <Image
              src={
                solid
                  ? "/imagens/marca/logo-azul.svg"
                  : "/imagens/marca/logo-branco.svg"
              }
              alt="Higitirso – Soluções de Higiene"
              width={190}
              height={38}
              priority
              unoptimized
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const hasMenu = "menu" in item;
                return (
                  <li
                    key={item.href}
                    onMouseEnter={() =>
                      hasMenu ? enter(item.menu as MenuKey) : setOpen(null)
                    }
                    onMouseLeave={hasMenu ? leave : undefined}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={hasMenu ? open === item.menu : undefined}
                      onFocus={() => hasMenu && enter(item.menu as MenuKey)}
                      className={clsx(
                        "relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.93rem] font-medium transition-colors",
                        solid
                          ? "text-navy-900 hover:text-brand-600"
                          : "text-white/90 hover:text-white",
                        isActive(item.href) &&
                          (solid ? "text-brand-600!" : "text-white"),
                      )}
                    >
                      {item.label}
                      {hasMenu && (
                        <ChevronDown
                          className={clsx(
                            "size-3.5 transition-transform",
                            open === item.menu && "rotate-180",
                          )}
                          aria-hidden
                        />
                      )}
                      {isActive(item.href) && (
                        <span
                          className={clsx(
                            "absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full",
                            solid ? "bg-brand-500" : "bg-white",
                          )}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.phone.href}
              className={clsx(
                "hidden items-center gap-2 px-3 text-sm font-semibold xl:inline-flex",
                solid ? "text-navy-900" : "text-white",
              )}
            >
              <Phone className="size-4" aria-hidden /> {site.phone.display}
            </a>
            <Link
              href="/contactos#proposta"
              className={clsx(
                "hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:inline-flex",
                solid
                  ? "bg-navy-900 text-white hover:bg-brand-600"
                  : "bg-white text-navy-900 hover:bg-brand-50",
              )}
            >
              Pedir proposta
            </Link>
            <button
              type="button"
              className={clsx(
                "grid size-11 place-items-center rounded-full lg:hidden",
                solid ? "text-navy-900" : "text-white",
              )}
              onClick={() => setMobile((v) => !v)}
              aria-label={mobile ? "Fechar menu" : "Abrir menu"}
              aria-expanded={mobile}
            >
              {mobile ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Mega menus */}
        <div
          className={clsx(
            "absolute inset-x-0 top-full hidden origin-top border-t border-line bg-white shadow-2xl shadow-navy-950/10 transition-all duration-300 lg:block",
            open
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0",
          )}
          onMouseEnter={() => clearTimeout(closeTimer.current)}
          onMouseLeave={leave}
        >
          <div className="container-x grid grid-cols-12 gap-8 py-9">
            {open === "solucoes" && (
              <>
                <div className="col-span-9 grid grid-cols-2 gap-x-6 gap-y-1 xl:grid-cols-4">
                  {solutions.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/solucoes/${s.slug}`}
                      className="group flex gap-3 rounded-2xl p-3 transition-colors hover:bg-brand-50"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                        <Icon name={s.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-navy-900">
                          {s.name}
                        </span>
                        <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-muted">
                          {s.short}
                        </span>
                      </span>
                    </Link>
                  ))}
                </div>
                <MenuFeature
                  href="/solucoes"
                  image="/imagens/banco/limpeza-luvas.webp"
                  title="Tudo para a higiene do seu espaço"
                  text="Oito áreas, do papel às máquinas, num só fornecedor."
                  cta="Ver todas as soluções"
                />
              </>
            )}
            {open === "setores" && (
              <>
                <div className="col-span-9 grid grid-cols-4 gap-4">
                  {sectors.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/setores/${s.slug}`}
                      className="group relative block overflow-hidden rounded-2xl"
                    >
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={s.image}
                          alt=""
                          fill
                          sizes="240px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="overlay-card absolute inset-0" />
                      </div>
                      <span className="absolute inset-x-3 bottom-3 flex items-center gap-2 text-sm font-semibold text-white">
                        <Icon name={s.icon} className="size-4" /> {s.name}
                      </span>
                    </Link>
                  ))}
                </div>
                <MenuFeature
                  href="/setores"
                  image="/imagens/setores/hotelaria-0.webp"
                  title="Soluções para o seu negócio"
                  text="Cada setor tem as suas exigências. Veja o que recomendamos para o seu."
                  cta="Ver todos os setores"
                />
              </>
            )}
          </div>
        </div>
      </header>
      {/* Menu móvel: fora do <header>, porque o backdrop-blur do header prenderia este elemento fixed à altura do header */}
      <div
        className={clsx(
          "fixed inset-x-0 top-[4.5rem] bottom-0 z-[45] overflow-y-auto bg-white transition-all duration-300 lg:hidden",
          mobile ? "visible opacity-100" : "invisible opacity-0",
        )}
        data-lenis-prevent
      >
        <nav aria-label="Menu móvel" className="container-x py-6">
          <ul className="divide-y divide-line">
            {nav.map((item) => {
              const key = "menu" in item ? (item.menu as MenuKey) : null;
              const children =
                key === "solucoes"
                  ? solutions.map((s) => ({
                      href: `/solucoes/${s.slug}`,
                      label: s.name,
                      icon: s.icon,
                    }))
                  : key === "setores"
                    ? sectors.map((s) => ({
                        href: `/setores/${s.slug}`,
                        label: s.name,
                        icon: s.icon,
                      }))
                    : null;
              return (
                <li key={item.href} className="py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="py-3 text-lg font-semibold text-navy-900"
                    >
                      {item.label}
                    </Link>
                    {children && (
                      <button
                        type="button"
                        className="grid size-10 place-items-center text-navy-900"
                        onClick={() =>
                          setMobileSection((v) => (v === key ? null : key))
                        }
                        aria-label={`Mostrar ${item.label}`}
                        aria-expanded={mobileSection === key}
                      >
                        <ChevronDown
                          className={clsx(
                            "size-5 transition-transform",
                            mobileSection === key && "rotate-180",
                          )}
                        />
                      </button>
                    )}
                  </div>
                  {children && mobileSection === key && (
                    <ul className="grid grid-cols-1 gap-1 pb-3 sm:grid-cols-2">
                      {children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[0.95rem] text-ink hover:bg-brand-50"
                          >
                            <Icon
                              name={c.icon}
                              className="size-4 text-brand-600"
                            />{" "}
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
          <div className="mt-6 grid gap-3">
            <Link
              href="/contactos#proposta"
              className="rounded-full bg-navy-900 px-6 py-4 text-center font-semibold text-white"
            >
              Pedir proposta
            </Link>
            <a
              href={site.phone.href}
              className="rounded-full border border-line px-6 py-4 text-center font-semibold text-navy-900"
            >
              {site.phone.display}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

function MenuFeature({
  href,
  image,
  title,
  text,
  cta,
}: {
  href: string;
  image: string;
  title: string;
  text: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group shape-drop relative col-span-3 block overflow-hidden"
    >
      <Image
        src={image}
        alt=""
        fill
        sizes="320px"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="overlay-brand absolute inset-0" />
      <div className="relative flex h-full flex-col justify-end p-6 text-white">
        <p className="text-lg leading-snug font-semibold">{title}</p>
        <p className="mt-2 text-sm text-white/80">{text}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
          {cta}{" "}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
