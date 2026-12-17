import { Suspense } from "react";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/sections/ContactForm";
import { Faq } from "@/components/sections/Faq";
import { SocialIcon } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/ui/primitives";
import { faqs } from "@/content/company";
import { sectors } from "@/content/sectors";
import { solutions } from "@/content/solutions";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contactos e pedido de proposta",
  description: `Fale com um especialista em higiene profissional. Ligue ${site.phone.display}, escreva para ${site.email} ou peça uma proposta online. Respondemos no próprio dia.`,
  path: "/contactos",
});

const channels = [
  { icon: Phone, label: site.phone.display, note: site.phone.note, href: site.phone.href },
  { icon: Phone, label: site.mobile.display, note: site.mobile.note, href: site.mobile.href },
  { icon: Mail, label: site.email, note: "Email geral", href: `mailto:${site.email}` },
  { icon: MessageCircle, label: "WhatsApp", note: site.mobile.display, href: site.whatsapp, external: true },
];

export default function ContactosPage() {
  const sectorOptions = sectors.map((s) => ({ value: s.slug, label: s.name }));
  const solutionOptions = solutions.map((s) => ({ value: s.slug, label: s.name }));
  return (
    <>
      <PageHero
        eyebrow="Contactos"
        title="Fale com um especialista."
        text="Ligue, escreva ou envie-nos o pedido. Respondemos com a maior brevidade, normalmente no próprio dia."
        image="/imagens/banco/reuniao.webp"
        crumbs={[{ label: "Contactos", href: "/contactos" }]}
      />

      <section className="container-x grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-16">
        <aside className="lg:col-span-4">
          <ul className="space-y-3" data-reveal="up" data-stagger>
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-3xl border border-line p-5 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <c.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{c.label}</span>
                    <span className="block text-sm text-muted">{c.note}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={site.address.mapUrl} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-3xl border border-line p-5 transition-colors hover:border-brand-300 hover:bg-brand-50">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <MapPin className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-navy-900">{site.address.street}</span>
                  <span className="block text-sm text-muted">
                    {site.address.postalCode} {site.address.city} · Ver no mapa
                  </span>
                </span>
              </a>
            </li>
          </ul>
          <div className="mt-8 rounded-3xl bg-mist p-6 text-sm text-muted" data-reveal="up">
            <p className="font-semibold text-navy-900">Siga-nos</p>
            <div className="mt-3 flex gap-2">
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-white text-navy-900 hover:text-brand-600">
                <SocialIcon name="instagram" />
              </a>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-white text-navy-900 hover:text-brand-600">
                <SocialIcon name="facebook" />
              </a>
            </div>
            <p className="mt-5">
              <span className="font-semibold text-navy-900">Empresa:</span> {site.legalName}
              <br />
              <span className="font-semibold text-navy-900">NIF:</span> {site.nif}
            </p>
          </div>
        </aside>

        <div id="proposta" className="scroll-mt-28 lg:col-span-8">
          <div className="rounded-[2.5rem] border border-line bg-white p-6 shadow-[0_30px_80px_-40px_rgb(8_52_77/0.3)] sm:p-10" data-reveal="up">
            <h2 className="title-md">Peça uma proposta</h2>
            <p className="mt-2 mb-8 text-muted">Conte-nos o tipo de espaço, os produtos que usa e as quantidades habituais.</p>
            <Suspense fallback={<div className="h-[40rem] animate-pulse rounded-3xl bg-mist" />}>
              <ContactForm sectors={sectorOptions} solutions={solutionOptions} />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="bg-mist py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Dúvidas" title="Perguntas frequentes" />
          <Faq items={faqs} className="mx-auto mt-12 max-w-3xl" />
        </div>
      </section>
    </>
  );
}
