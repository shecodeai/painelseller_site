# Painel Seller — Site

Landing page pública do Painel Seller, para vendedores Amazon Brasil (PS-245).

## Stack

- Next.js 14 (App Router) + TypeScript
- Sem banco e sem chamada de API: preços e textos fixos no HTML

## Comandos

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Estrutura

- `src/landing/body.html` — o conteúdo da página (gabarito aprovado em `docs/mockups/PS-245-landing`)
- `src/app/landing.css` — estilos da página
- `src/app/page.tsx` — metadados, dados estruturados e a leitura do HTML
- `public/landing.js` — interações (abas, ciclo do plano, dúvidas, vídeo do YouTube)
- `public/assets/monitor-thumb.jpg` — capa do vídeo do Monitor de Vendas
- `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, `public/llms.txt` — SEO
- `/privacidade` redireciona para a política do app (`app.painelseller.com.br/privacidade`)

## Ao mudar texto ou preço

Edite `src/landing/body.html` (e o `public/landing.js` para os preços por ciclo). Os preços ainda precisam ser
alinhados com o back antes de publicar.
