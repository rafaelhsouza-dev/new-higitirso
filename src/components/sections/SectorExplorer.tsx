"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "@/components/ui/Icon";

type Item = { slug: string; name: string; short: string; icon: string; image: string };

export function SectorExplorer({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  return (
    <>
      {/* Desktop: lista + imagem que muda */}
      <div className="hidden gap-12 lg:grid lg:grid-cols-12">
        <ul className="col-span-5 divide-y divide-line border-y border-line" data-reveal="left">
          {items.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/setores/${s.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center gap-4 py-5"
              >
                <span
                  className={clsx(
                    "grid size-12 shrink-0 place-items-center rounded-2xl transition-all duration-500",
                    active === i ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600",
                  )}
                >
                  <Icon name={s.icon} className="size-5" />
                </span>
                <span className={clsx("flex-1 text-xl font-semibold transition-colors duration-300 font-display", active === i ? "text-brand-600" : "text-navy-900")}>
                  {s.name}
                </span>
                <ArrowUpRight
                  className={clsx("size-5 transition-all duration-300", active === i ? "translate-x-0 text-brand-600 opacity-100" : "-translate-x-2 opacity-0")}
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative col-span-7 min-h-[34rem]" data-reveal="right">
          {items.map((s, i) => (
            <div
              key={s.slug}
              className={clsx(
                "shape-drop-r absolute inset-0 overflow-hidden transition-all duration-700 ease-out-expo",
                active === i ? "scale-100 opacity-100" : "pointer-events-none scale-[1.04] opacity-0",
              )}
              aria-hidden={active !== i}
            >
              <Image src={s.image} alt={s.name} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" priority={i === 0} />
              <div className="overlay-card absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                <p className="max-w-md text-lg leading-relaxed text-white/90">{s.short}</p>
                <Link
                  href={`/setores/${s.slug}`}
                  tabIndex={active === i ? 0 : -1}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-brand-50"
                >
                  Soluções para {s.name.toLowerCase()} <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: cartões em carrossel */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden" data-lenis-prevent>
        {items.map((s) => (
          <Link key={s.slug} href={`/setores/${s.slug}`} className="shape-drop relative block aspect-[3/4] w-[78%] shrink-0 snap-start overflow-hidden sm:w-[45%]">
            <Image src={s.image} alt={s.name} fill sizes="80vw" className="object-cover" />
            <div className="overlay-card absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <Icon name={s.icon} className="mb-3 size-6" />
              <p className="text-xl font-semibold">{s.name}</p>
              <p className="mt-2 line-clamp-3 text-sm text-white/85">{s.short}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
