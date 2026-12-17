import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { sectors } from "@/content/sectors";
import { solutions } from "@/content/solutions";

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Pedido inválido." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: parsed.error.issues[0]?.message ?? "Dados inválidos." }, { status: 422 });
  }
  const d = parsed.data;
  if (d.website) return NextResponse.json({ ok: true }); // robô: fingir sucesso

  const setor = sectors.find((s) => s.slug === d.setor)?.name ?? d.setor;
  const sol = d.solucoes.map((slug) => solutions.find((s) => s.slug === slug)?.name ?? slug);
  const rows: [string, string][] = [
    ["Nome", d.nome],
    ["Empresa", d.empresa],
    ["Email", d.email],
    ["Telefone", d.telefone],
    ["NIF", d.nif],
    ["Setor", setor],
    ["Volume aproximado", d.volume],
    ["O que procura", sol.join(", ")],
    ["Mensagem", d.mensagem],
  ];

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Sem chave configurada: regista no servidor para não perder o pedido.
    console.info("[contacto] Novo pedido de proposta (RESEND_API_KEY em falta):", Object.fromEntries(rows));
    return NextResponse.json({ ok: true });
  }

  const html = `<h2>Novo pedido de proposta</h2><table cellpadding="6">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${escape(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Site Higitirso <site@higitirso.com>",
      to: (process.env.CONTACT_TO ?? "geral@higitirso.com").split(","),
      reply_to: d.email,
      subject: `Pedido de proposta: ${d.empresa}${setor ? ` (${setor})` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[contacto] Falha no envio:", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "Não foi possível enviar agora. Tente novamente ou ligue-nos." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
