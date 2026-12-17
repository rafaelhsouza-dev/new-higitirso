import { z } from "zod";

export const contactSchema = z.object({
  nome: z.string().trim().min(2, "Indique o seu nome.").max(120),
  empresa: z.string().trim().min(2, "Indique a empresa ou instituição.").max(160),
  email: z.string().trim().email("Indique um email válido.").max(160),
  telefone: z.string().trim().min(9, "Indique um telefone válido.").max(30),
  nif: z.string().trim().max(20).optional().default(""),
  setor: z.string().trim().max(60).optional().default(""),
  volume: z.string().trim().max(60).optional().default(""),
  solucoes: z.array(z.string().max(60)).max(12).optional().default([]),
  mensagem: z.string().trim().max(4000).optional().default(""),
  consentimento: z.literal(true, { message: "É necessário aceitar a política de privacidade." }),
  // Armadilha para robôs: tem de vir vazio
  website: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
