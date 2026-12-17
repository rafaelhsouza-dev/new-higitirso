"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import clsx from "clsx";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Option = { value: string; label: string };

export function ContactForm({ sectors, solutions }: { sectors: Option[]; solutions: Option[] }) {
  const params = useSearchParams();
  const initialSolution = params.get("solucao");
  const marca = params.get("marca");
  const servico = params.get("servico");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [error, setError] = useState("");

  const area = params.get("area");
  const serviceMessages: Record<string, string> = {
    doseamento: "Gostaria de pedir uma visita técnica para sistemas de doseamento.",
    "apoio-tecnico": "Gostaria de falar com um técnico sobre os produtos e as rotinas de limpeza do meu espaço.",
    entregas: "Gostaria de uma proposta de fornecimento regular, com entrega e reposição.",
    documentacao: "Gostaria de receber as fichas técnicas e de segurança dos produtos.",
  };
  const initialMessage =
    marca === "higpro"
      ? "Gostaria de conhecer os produtos HIGPRO equivalentes aos que uso hoje."
      : servico && serviceMessages[servico]
        ? serviceMessages[servico]
        : area
          ? `Gostaria de uma proposta para: ${area}.`
          : "";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      nome: fd.get("nome"),
      empresa: fd.get("empresa"),
      email: fd.get("email"),
      telefone: fd.get("telefone"),
      nif: fd.get("nif") ?? "",
      setor: fd.get("setor") ?? "",
      volume: fd.get("volume") ?? "",
      solucoes: fd.getAll("solucoes"),
      mensagem: fd.get("mensagem") ?? "",
      consentimento: fd.get("consentimento") === "on",
      website: fd.get("website") ?? "",
    };
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error ?? "Erro ao enviar.");
      setStatus("ok");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Erro ao enviar.");
    }
  }

  if (status === "ok")
    return (
      <div className="flex flex-col items-center rounded-[2rem] bg-brand-50 p-10 text-center" role="status">
        <CheckCircle2 className="size-14 text-brand-600" />
        <p className="mt-5 text-2xl font-bold text-navy-900">Pedido enviado. Obrigado!</p>
        <p className="mt-2 max-w-md text-muted">Recebemos o seu pedido e respondemos com a maior brevidade, normalmente no próprio dia.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-semibold text-brand-600 hover:underline">
          Enviar outro pedido
        </button>
      </div>
    );

  const input =
    "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-brand-500 focus:ring-4 focus:ring-brand-100";

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2" noValidate={false}>
      <Field label="Nome" htmlFor="nome">
        <input id="nome" name="nome" required autoComplete="name" className={input} />
      </Field>
      <Field label="Empresa ou instituição" htmlFor="empresa">
        <input id="empresa" name="empresa" required autoComplete="organization" className={input} />
      </Field>
      <Field label="Email" htmlFor="email">
        <input id="email" name="email" type="email" required autoComplete="email" className={input} />
      </Field>
      <Field label="Telefone" htmlFor="telefone">
        <input id="telefone" name="telefone" type="tel" required autoComplete="tel" className={input} />
      </Field>
      <Field label="NIF" htmlFor="nif" optional>
        <input id="nif" name="nif" inputMode="numeric" className={input} />
      </Field>
      <Field label="Setor" htmlFor="setor" optional>
        <select id="setor" name="setor" defaultValue={params.get("setor") ?? ""} className={input}>
          <option value="">Escolha uma opção</option>
          {sectors.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
          <option value="outro">Outro</option>
        </select>
      </Field>
      <Field label="Volume aproximado" htmlFor="volume" optional className="sm:col-span-2">
        <input id="volume" name="volume" placeholder="Ex.: encomenda mensal, uma palete por trimestre…" className={input} />
      </Field>
      <fieldset className="sm:col-span-2">
        <legend className="mb-3 text-sm font-semibold text-navy-900">
          O que procura? <span className="font-normal text-muted">(opcional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {solutions.map((s) => (
            <label key={s.value} className="cursor-pointer">
              <input type="checkbox" name="solucoes" value={s.value} defaultChecked={s.value === initialSolution} className="peer sr-only" />
              <span className="inline-flex rounded-full border border-line bg-white px-4 py-2 text-sm transition-colors peer-checked:border-brand-600 peer-checked:bg-brand-600 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand-100 hover:border-brand-400">
                {s.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Field label="Mensagem" htmlFor="mensagem" optional className="sm:col-span-2">
        <textarea id="mensagem" name="mensagem" rows={5} defaultValue={initialMessage} placeholder="Tipo de espaço, produtos que usa hoje, quantidades habituais…" className={input} />
      </Field>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Site</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm text-muted sm:col-span-2">
        <input type="checkbox" name="consentimento" required className="mt-0.5 size-5 shrink-0 rounded accent-brand-600" />
        <span>
          Aceito que a Higitirso use estes dados para responder ao meu pedido, nos termos da{" "}
          <Link href="/privacidade" className="font-semibold text-brand-600 hover:underline">
            política de privacidade
          </Link>
          .
        </span>
      </label>
      {status === "error" && (
        <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2.5 rounded-full bg-navy-900 px-8 py-4 font-semibold text-white transition-colors hover:bg-brand-600 disabled:opacity-60"
        >
          {status === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {status === "sending" ? "A enviar…" : "Pedir proposta"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, optional, className, children }: { label: string; htmlFor: string; optional?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-navy-900">
        {label} {optional && <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children}
    </div>
  );
}
