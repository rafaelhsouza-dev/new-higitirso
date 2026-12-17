import clsx from "clsx";
import { Plus } from "lucide-react";
import { JsonLd, faqLd } from "@/lib/seo";

/** Acordeão nativo (details/summary): acessível, sem JavaScript, e com dados estruturados FAQPage. */
export function Faq({ items, className }: { items: readonly { q: string; a: string }[]; className?: string }) {
  return (
    <div className={clsx("divide-y divide-line rounded-[2rem] border border-line bg-white", className)} data-reveal="up">
      <JsonLd data={faqLd(items)} />
      {items.map((f) => (
        <details key={f.q} className="group px-6 sm:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-navy-900 [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="-mt-1 pb-6 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
