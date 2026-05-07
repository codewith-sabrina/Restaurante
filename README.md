# 🍲 Culinária Caseira — PWA

Aplicativo de cardápio e delivery feito com **React + Vite + VitePWA**.

## Tecnologias

- React 18 + React Router DOM v6
- Vite 5
- vite-plugin-pwa (Service Worker + Manifest)

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/cardapio` | Cardápio |
| `/prato/:id` | Detalhe do Prato |
| `/carrinho` | Carrinho |
| `/checkout` | Finalizar Pedido |
| `/confirmacao` | Confirmação |

## Como rodar

```bash
npm install
npm run dev
```

## Build de produção (gera o PWA)

```bash
npm run build
npm run preview
```

> Os ícones `/public/icon-192.png` e `/public/icon-512.png` precisam ser substituídos por PNGs reais antes do deploy.
