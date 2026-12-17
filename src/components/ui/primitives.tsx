import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "light" | "outline" | "ghost-light";
  className?: string;
  external?: boolean;
  icon?: "arrow" | "up" | "none";
};

export function Button({ href, children, variant = "primary", className, external, icon = "arrow" }: ButtonProps) {
  const cls = clsx(
    "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition-all duration-300",
    variant === "primary" && "bg-navy-900 text-white hover:bg-brand-600 shadow-lg shadow-navy-900/10",
    variant === "light" && "bg-white text-navy-900 hover:bg-brand-50 shadow-lg shadow-navy-950/20",
    variant === "outline" && "border border-navy-900/15 text-navy-900 hover:border-brand-600 hover:text-brand-600",
    variant === "ghost-light" && "border border-white/30 text-white backdrop-blur-sm hover:bg-white/10",
    className,
  );
  const Arrow = icon === "up" ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span>{children}</span>
      {icon !== "none" && <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Título animado palavra a palavra (o texto fica no HTML para SEO). */
export function SplitTitle({
  text,
  highlight,
  as: Tag = "h1",
  className,
  highlightClassName = "text-gradient-light",
  delay,
}: {
  text: string;
  /** Parte final do texto a destacar com cor (ex.: "para todo o país."). */
  highlight?: string;
  as?: "h1" | "h2";
  className?: string;
  highlightClassName?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  const hl = highlight && text.endsWith(highlight) ? highlight.split(" ").length : 0;
  return (
    <Tag className={className} data-split data-delay={delay}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span data-word className={clsx("inline-block will-change-transform", i >= words.length - hl && highlightClassName)}>
            {w}
            {"\u00a0"}
          </span>
        </span>
      ))}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  className,
  light,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)} data-reveal="up">
      {eyebrow && <p className={clsx("eyebrow mb-4", light && "text-brand-300!", align === "center" && "justify-center")}>{eyebrow}</p>}
      <h2 className={clsx("title-lg", light && "text-white")}>{title}</h2>
      {text && <p className={clsx("lead mt-5", light && "text-white/75")}>{text}</p>}
    </div>
  );
}

// Onda original + cópia espelhada (largura 2880) para deslizar na horizontal sem emendas.
// As tangentes nas pontas são horizontais, para a junção ficar suave.
const WAVE_LOOP =
  "M0,64 C180,64 420,124 760,96 C1060,70 1260,24 1440,24 " +
  "C1620,24 1820,70 2120,96 C2460,124 2700,64 2880,64 L2880,120 L0,120 Z";
const WAVE_STATIC = "M0,64 C240,120 480,128 760,96 C1040,64 1240,8 1440,24 L1440,120 L0,120 Z";

export function Wave({ className, fill = "#ffffff", animated = true }: { className?: string; fill?: string; animated?: boolean }) {
  return (
    <svg
      className={clsx("pointer-events-none absolute inset-x-0 bottom-[-1px] w-full", className)}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden
      data-wave
    >
      {animated ? (
        <path d={WAVE_LOOP} fill={fill}>
          <animateTransform attributeName="transform" type="translate" from="0 0" to="-1440 0" dur="18s" repeatCount="indefinite" />
        </path>
      ) : (
        <path d={WAVE_STATIC} fill={fill} />
      )}
    </svg>
  );
}

export function Chip({ children, href }: { children: ReactNode; href?: string }) {
  const cls =
    "inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-1.5 text-sm text-ink transition-colors";
  if (!href) return <span className={cls}>{children}</span>;
  return (
    <Link href={href} className={clsx(cls, "hover:border-brand-400 hover:bg-brand-50 hover:text-brand-700")}>
      {children}
      <ArrowUpRight className="size-3.5 opacity-50" aria-hidden />
    </Link>
  );
}
