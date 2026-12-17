import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { Solution } from "@/content/solutions";
import type { Post } from "@/content/posts";
import { formatDate } from "@/content/posts";
import { brands, type Brand } from "@/content/brands";
import { stats } from "@/content/site";
import { Icon } from "@/components/ui/Icon";

export function SolutionCard({ s, className }: { s: Solution; className?: string }) {
  return (
    <Link href={`/solucoes/${s.slug}`} className={clsx("group shape-drop relative block overflow-hidden bg-navy-900", className)}>
      <div className="relative aspect-[4/5]">
        <Image src={s.image} alt={s.imageAlt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110" />
        <div className="overlay-card absolute inset-0 transition-opacity duration-500 group-hover:opacity-90" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <span className="mb-4 grid size-11 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur-md">
          <Icon name={s.icon} className="size-5" />
        </span>
        <h3 className="text-xl font-bold text-white">{s.name}</h3>
        <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/85 opacity-0 transition-all duration-500 group-hover:max-h-32 group-hover:opacity-100 group-focus-visible:max-h-32 group-focus-visible:opacity-100">
          {s.short}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300">
          Saber mais <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function PostCard({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="group block">
      <div className="shape-drop relative aspect-[16/10] overflow-hidden bg-mist">
        <Image src={p.image} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-navy-900">{p.category}</span>
      </div>
      <p className="mt-5 text-sm text-muted">
        <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.readingMinutes} min de leitura
      </p>
      <h3 className="mt-2 text-xl leading-snug font-bold transition-colors group-hover:text-brand-600">{p.title}</h3>
      <p className="mt-2 line-clamp-2 text-muted">{p.excerpt}</p>
    </Link>
  );
}

export function StatsStrip({ className, variant = "card" }: { className?: string; variant?: "card" | "glass" }) {
  const glass = variant === "glass";
  return (
    <div
      className={clsx(
        "relative z-10",
        glass
          ? "rounded-[1.75rem] bg-white/[0.07] p-5 ring-1 ring-white/15 backdrop-blur-md sm:p-8"
          : "rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-30px_rgb(8_52_77/0.35)] sm:p-10",
        className,
      )}
    >
      <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5" data-reveal="up" data-stagger data-delay={glass ? "0.8" : undefined}>
        {stats.map((s) => (
          <div
            key={s.label}
            className={clsx("text-center lg:border-l lg:first:border-0", glass ? "lg:border-white/15" : "lg:border-line", glass && "last:col-span-2 sm:last:col-span-1")}
          >
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className={clsx("font-display font-extrabold", glass ? "text-3xl text-white sm:text-4xl" : "text-4xl text-navy-900 sm:text-5xl")}>
                <span className={glass ? "text-brand-300" : "text-brand-500"}>{s.prefix}</span>
                <span data-count={s.value}>{s.value.toLocaleString("pt-PT")}</span>
                <span className={glass ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}>{s.suffix}</span>
              </span>
              <span className={clsx("mt-1.5 block text-sm leading-snug", glass ? "text-white/70" : "text-muted")}>{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function BrandLogo({ b, className }: { b: Brand; className?: string }) {
  return <Image src={b.logo} alt={b.name} width={180} height={80} className={clsx("h-auto max-h-14 w-auto max-w-[min(9rem,100%)] object-contain", className)} unoptimized={b.logo.endsWith(".svg")} />;
}

export function BrandsShowcase() {
  const dinpq = brands.find((b) => b.featured)!;
  const others = brands.filter((b) => !b.featured);
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Link
        href="/marcas#dinpq"
        className="group shape-drop relative isolate flex flex-col justify-between overflow-hidden bg-brand-gradient p-8 text-white sm:p-10 lg:col-span-5"
        data-reveal="left"
      >
        <div className="grain absolute inset-0 -z-10 opacity-30" />
        <div>
          <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wide ring-1 ring-white/25">{dinpq.badge}</span>
          <div className="mt-8 inline-flex rounded-2xl bg-white px-6 py-4">
            <BrandLogo b={dinpq} className="max-h-12" />
          </div>
          <p className="mt-6 text-xl leading-snug font-semibold">{dinpq.line}</p>
          <ul className="mt-6 space-y-3 text-sm text-white/80">
            {dinpq.points?.map((p) => (
              <li key={p.title} className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-300" />
                <span>
                  <strong className="font-semibold text-white">{p.title}.</strong> {p.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-8 inline-flex items-center gap-2 font-semibold">
          Conhecer a DINPQ <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </Link>
      <ul className="grid grid-cols-2 content-center gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-5" data-reveal="up" data-stagger>
        {others.map((b) => (
          <li key={b.slug}>
            <Link
              href={b.href ?? `/marcas#${b.slug}`}
              className="group relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-3xl border border-line bg-white px-4 pt-3 pb-6 text-center transition-all duration-500 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
              title={b.line}
            >
              <BrandLogo b={b} className="max-h-10! max-w-[82%]! opacity-80 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0" />
              <span className="absolute inset-x-3 bottom-2 truncate text-[0.7rem] leading-tight text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100">{b.name}</span>
            </Link>
          </li>
        ))}
        <li className="col-span-2 flex items-center sm:col-span-3 lg:col-span-5">
          <p className="text-sm text-muted">
            Marcas de referência em cada área, escolhidas por quem conhece os produtos por dentro.{" "}
            <Link href="/marcas" className="font-semibold text-brand-600 hover:underline">
              Ver todas as marcas
            </Link>
          </p>
        </li>
      </ul>
    </div>
  );
}
