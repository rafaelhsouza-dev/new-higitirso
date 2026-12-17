# Higitirso: site institucional

Site da Higitirso (higiene profissional B2B, Santo Tirso). Next.js 16 (App Router, Cache Components), Tailwind CSS v4, GSAP + ScrollTrigger e Lenis.

## Desenvolvimento

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build && npm start
```

## Estrutura

- `src/content/`: todo o conteúdo editável (soluções, setores, marcas, serviços, empresa, blog, contactos).
- `src/app/`: páginas (`/solucoes`, `/setores`, `/servicos`, `/marcas`, `/empresa`, `/higpro`, `/blog`, `/contactos`…), `sitemap.ts`, `robots.ts`, `manifest.ts` e a imagem Open Graph.
- `src/components/motion/MotionManager.tsx`: animações declarativas por atributos (`data-reveal`, `data-parallax`, `data-count`, `data-split`, `data-immediate`) e scroll suave/âncoras.
- `src/app/api/contacto/route.ts`: pedido de proposta (validação com zod e envio por Resend).
- `public/imagens/banco/`: fotografias de banco (Unsplash) propostas, a validar pela cliente.

## Variáveis de ambiente

Ver `.env.example`.

| Variável | Para quê |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domínio final (canonical, sitemap, OG). Na Vercel, se vazio, usa o domínio de produção do projeto. |
| `ALLOW_INDEXING` | `true` só no domínio final. Vazio: `noindex` e robots a bloquear (versão de aprovação). |
| `RESEND_API_KEY` | Envio dos pedidos de proposta por email. Sem chave, ficam só no log. |
| `CONTACT_TO` / `CONTACT_FROM` | Destinatário e remetente dos emails do formulário. |

## Deploy

- **Aprovação:** Vercel, ligada a este repositório (deploy automático a cada push na `main`).
- **Produção (depois da aprovação):** VPS com dashboard de administração.

As URLs antigas do Shopify (`/products/*`, `/collections/*`, `/pages/*`, `/blogs/*`) redirecionam com 301 (ver `next.config.ts`).
