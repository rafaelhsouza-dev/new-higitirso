import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { SplitTitle, Wave } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export type Crumb = { label: string; href: string };

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  imageAlt = "",
  icon,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image: string;
  imageAlt?: string;
  icon?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const all = [{ label: "Início", href: "/" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-navy-950 pt-36 pb-28 text-white sm:pt-44 sm:pb-36">
      <JsonLd data={breadcrumbLd(all)} />
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -inset-y-[12%] inset-x-0" data-parallax="0.25">
          <Image src={image} alt={imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>
        <div className="overlay-brand absolute inset-0" />
        <div className="grain absolute inset-0 opacity-40" />
      </div>
      <div className="container-x">
        <nav aria-label="Caminho" className="mb-8" data-reveal="fade">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden />}
                {i < all.length - 1 ? (
                  <Link href={c.href} className="hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-brand-300" data-reveal="fade">
            {icon && (
              <span className="grid size-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20 backdrop-blur">
                <Icon name={icon} className="size-5 text-white" />
              </span>
            )}
            {eyebrow}
          </p>
          <SplitTitle text={title} className="title-xl text-white" />
          {text && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80" data-reveal="up" data-delay="0.3">
              {text}
            </p>
          )}
          {children && (
            <div className="mt-9 flex flex-wrap gap-3" data-reveal="up" data-delay="0.45">
              {children}
            </div>
          )}
        </div>
      </div>
      <Wave />
    </section>
  );
}
