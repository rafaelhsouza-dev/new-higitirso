"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const visible = (el: Element) =>
  (el as HTMLElement & { checkVisibility?: () => boolean }).checkVisibility?.() ?? true;

const pick = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector)).filter(visible);

/**
 * Anima, de forma declarativa, os elementos com atributos data-*:
 *  - data-reveal="up|left|right|fade|scale"  entrada ao fazer scroll (com data-delay opcional)
 *  - data-stagger                            filhos diretos entram em cascata
 *  - data-parallax="0.2"                     deslocação vertical suave (imagens dentro de molduras)
 *  - data-count="1000"                       contador numérico
 *  - data-immediate (num antepassado)        reveal/contador sem esperar pelo scroll
 *  - data-split                              título palavra a palavra
 *  - data-progress                           barra que acompanha o scroll da secção
 */
/** Faz scroll até ao elemento do hash atual (compensa o header fixo). */
function scrollToHash(smooth: boolean) {
  const id = window.location.hash ? decodeURIComponent(window.location.hash.slice(1)) : "";
  const el = id ? document.getElementById(id) : null;
  if (!el) return false;
  const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
  // O Lenis já respeita scroll-margin-top; só somamos a folga do header se o elemento não a tiver.
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  if (lenis) lenis.scrollTo(el, { offset: margin ? 0 : -110, immediate: !smooth, duration: 1.1, force: true });
  else {
    const y = el.getBoundingClientRect().top + window.scrollY - (margin || 110);
    window.scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
  }
  return true;
}

export function MotionManager() {
  const pathname = usePathname();

  // Smooth scroll global (uma vez)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    // Links com âncora para a página atual (ex.: «Pedir proposta» estando já em /contactos):
    // o URL pode nem mudar, por isso tratamos o scroll aqui.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      if (!document.getElementById(decodeURIComponent(url.hash.slice(1)))) return;
      e.preventDefault();
      if (url.hash !== window.location.hash) history.pushState(history.state, "", url.hash);
      scrollToHash(true);
    };
    const onHash = () => scrollToHash(true);
    document.addEventListener("click", onClick, true);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Animações por página
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (!window.location.hash) lenis?.scrollTo(0, { immediate: true });

    let ctx: gsap.Context | undefined;
    const timers: number[] = [];
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        if (reduce) {
          document.querySelectorAll<SVGSVGElement>("svg[data-wave]").forEach((svg) => {
            svg.pauseAnimations();
            svg.setCurrentTime(0);
          });
          gsap.set(pick("[data-reveal]"), { opacity: 1, clearProps: "transform" });
          pick("[data-count]").forEach((el) => (el.textContent = Number(el.dataset.count).toLocaleString("pt-PT")));
          return;
        }

        // Títulos palavra a palavra
        pick("[data-split]").forEach((el) => {
          const words = el.querySelectorAll<HTMLElement>("[data-word]");
          gsap.fromTo(
            words,
            { yPercent: 110, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.1, ease: "expo.out", stagger: 0.06, delay: Number(el.dataset.delay ?? 0.1) },
          );
        });

        // Entradas
        const from: Record<string, gsap.TweenVars> = {
          up: { y: 48, opacity: 0 },
          left: { x: -60, opacity: 0 },
          right: { x: 60, opacity: 0 },
          fade: { opacity: 0 },
          scale: { scale: 0.92, opacity: 0 },
        };
        pick("[data-reveal]").forEach((el) => {
          const kind = el.dataset.reveal || "up";
          const stagger = el.hasAttribute("data-stagger");
          const targets = stagger ? Array.from(el.children) : [el];
          if (stagger) gsap.set(el, { opacity: 1 });
          gsap.fromTo(targets, from[kind] ?? from.up, {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.1,
            ease: "expo.out",
            delay: Number(el.dataset.delay ?? 0),
            stagger: stagger ? 0.09 : 0,
            // data-immediate: anima logo ao carregar (ex.: conteúdo da primeira dobra)
            scrollTrigger: el.closest("[data-immediate]") ? undefined : { trigger: el, start: "top 88%", once: true },
          });
        });

        // Parallax
        pick("[data-parallax]").forEach((el) => {
          const speed = Number(el.dataset.parallax || 0.15);
          gsap.fromTo(
            el,
            { yPercent: -speed * 50 },
            {
              yPercent: speed * 50,
              ease: "none",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });

        // Contadores
        pick("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 2,
            ease: "power3.out",
            delay: el.closest("[data-immediate]") ? 0.6 : 0,
            scrollTrigger: el.closest("[data-immediate]") ? undefined : { trigger: el, start: "top 92%", once: true },
            onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString("pt-PT")),
          });
        });

        // Barras de progresso (linha do tempo)
        pick("[data-progress]").forEach((el) => {
          gsap.fromTo(
            el,
            { scaleY: 0, scaleX: 1 },
            {
              scaleY: 1,
              ease: "none",
              transformOrigin: "top center",
              scrollTrigger: { trigger: el.parentElement ?? el, start: "top 70%", end: "bottom 60%", scrub: true },
            },
          );
        });
      });
      ScrollTrigger.refresh();
      if (scrollToHash(false)) {
        // Repete depois de imagens/Suspense assentarem, para não ficar ao lado do alvo.
        timers.push(window.setTimeout(() => scrollToHash(false), 120), window.setTimeout(() => scrollToHash(true), 450));
      }
    });

    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [pathname]);

  return null;
}
