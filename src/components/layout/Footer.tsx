import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { sectors } from "@/content/sectors";

export function SocialIcon({ name, className = "size-5" }: { name: "instagram" | "facebook" | "whatsapp"; className?: string }) {
  const paths = {
    instagram:
      "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.1 1.1 0 1 0 0 2.3 1.1 1.1 0 0 0 0-2.3Z",
    facebook: "M13.5 21.9v-8h2.7l.4-3.2h-3.1V8.7c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.3H7.6v3.2h2.8v8h3.1Z",
    whatsapp:
      "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3c-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.3-.6-.4Z",
  };
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/75">
      <div className="grain pointer-events-none absolute inset-0 opacity-20" />
      <div className="container-x relative grid gap-12 py-16 sm:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Image src="/imagens/marca/logo-branco.svg" alt="Higitirso – Soluções de Higiene" width={200} height={40} unoptimized className="h-9 w-auto" />
          <p className="mt-6 max-w-sm leading-relaxed">
            Especialistas em higiene e limpeza profissional para empresas e instituições. De Santo Tirso para todo o país.
          </p>
          <div className="mt-6 flex gap-2">
            {[
              { name: "instagram" as const, href: site.social.instagram, label: "Instagram" },
              { name: "facebook" as const, href: site.social.facebook, label: "Facebook" },
              { name: "whatsapp" as const, href: site.whatsapp, label: "WhatsApp" },
            ].map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid size-11 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-colors hover:bg-brand-600"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>
        </div>
        <FooterCol title="Soluções" links={solutions.map((s) => ({ href: `/solucoes/${s.slug}`, label: s.name }))} />
        <FooterCol title="Setores" links={sectors.map((s) => ({ href: `/setores/${s.slug}`, label: s.name }))} />
        <FooterCol
          title="Higitirso"
          links={[
            { href: "/empresa", label: "Empresa" },
            { href: "/servicos", label: "Serviços" },
            { href: "/marcas", label: "Marcas" },
            { href: "/higpro", label: "HIGPRO" },
            { href: "/blog", label: "Blog" },
            { href: "/contactos", label: "Contactos" },
          ]}
        />
        <div className="lg:col-span-2">
          <p className="mb-5 font-semibold text-white">Contactos</p>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={site.phone.href} className="flex gap-2.5 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <span>
                  {site.phone.display}
                  <span className="block text-xs text-white/45">{site.phone.note}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={site.mobile.href} className="flex gap-2.5 hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <span>
                  {site.mobile.display}
                  <span className="block text-xs text-white/45">{site.mobile.note}</span>
                </span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-2.5 hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2.5 hover:text-white">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.postalCode} {site.address.city}
                </span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name} · {site.legalName} · NIF {site.nif}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacidade" className="hover:text-white">Política de privacidade</Link></li>
            <li><Link href="/termos" className="hover:text-white">Termos de utilização</Link></li>
            <li><a href={site.complaintsBook} target="_blank" rel="noopener noreferrer" className="hover:text-white">Livro de Reclamações</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="lg:col-span-2">
      <p className="mb-5 font-semibold text-white">{title}</p>
      <ul className="space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
