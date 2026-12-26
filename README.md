# BN Designer — Frontend

Loja virtual de artes gráficas digitais. React + Vite, React Router, Axios, Redux Toolkit e Context API.
Esta primeira versão entrega a **página inicial** e a base para as próximas telas.

## Como executar

```bash
npm install
cp .env.example .env     # no Windows: copy .env.example .env
npm run dev              # http://localhost:5173
npm run build            # gera a pasta dist/
npm run lint
```

## Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `VITE_API_BASE_URL` | URL base do backend. |
| `VITE_USE_MOCK` | `true` (padrão) usa os dados simulados de `src/data`. Use `false` com a API real. |

## Estrutura

```
src/
├── api/         http.js (Axios + interceptors), endpoints.js (caminhos), request.js (mock x API)
├── assets/      logo.png e estilos (styles/)
├── components/
│   ├── layout/  AnnouncementBar, Header, Navbar (categorias), NewsletterSection, Footer, MainLayout
│   └── ui/      ProductCard, CategoryCard, SearchBar, Button, RatingStars, SectionTitle,
│                TestimonialCard, FAQItem, Carousel, Loading, EmptyState, Icon, PaymentBadges
├── context/     AuthContext, ToastContext
├── data/        dados simulados e textos editáveis (produtos, categorias, avaliações, FAQ, rodapé…)
├── hooks/       useFetch, useDebounce, useSearch, useReducedMotion
├── pages/       Home.jsx (+ home/ com as seções), PlaceholderPage.jsx
├── redux/       store e cartSlice (carrinho)
├── services/    produtos, categorias, avaliações, newsletter, auth, pedidos, conteúdo
└── utils/       formatação (BRL, datas), validações, constantes
```

## Integração com o backend

Nenhum endpoint foi inventado. Cada caminho de `src/api/endpoints.js` está `null`:
preencha-o quando o contrato existir e ajuste os serviços ao formato real da resposta.
Com `VITE_USE_MOCK=true` os serviços usam `src/data`. `authService` e `orderService` não têm mock
e só funcionam com a API. O esquema de autenticação (hoje `Bearer`, em `api/http.js`) é provisório.

As artes de produtos e categorias em `src/assets/images` foram recortadas do protótipo e servem só como dado de desenvolvimento. Com a API, `imageUrl` virá do backend; sem ela, o cartão mostra "Imagem indisponível".

## Pontos para revisar

- Tipografia: Plus Jakarta Sans (títulos, preços, botões) e Inter (textos); a escala fica em `src/assets/styles/global.css`.
- As respostas 2 a 5 do FAQ (`src/data/faq.js`) são textos provisórios.
- Links de redes sociais (`src/data/siteInfo.js`) estão vazios; o e-mail do rodapé foi copiado do protótipo.
- Catálogo, produto, login, conta, Meus Arquivos e carrinho são rotas reservadas (`PlaceholderPage`).
  O botão **Comprar** adiciona o item ao carrinho (Redux); não há checkout.
- O botão **Ver Mais** leva a `/catalogo?secao=...`, e as categorias a `/catalogo?categoria=...`.
- A newsletter só valida e chama o serviço; com mock não grava nada.

## Nova página

Crie o arquivo em `src/pages`, adicione a rota em `src/App.jsx` e a constante em `src/utils/constants.js`.
