# Site Capita 10 Bet (capita10.fyi)

Site em Astro: gera HTML estático igual ao anterior, com menu, rodapé, schema e sitemap automáticos.
O conteúdo é editado pelo painel do Pages CMS (https://app.pagescms.org), sem mexer em código.

## Onde fica cada coisa

| O que | Arquivo | No painel |
|---|---|---|
| Textos, botões (CTAs), FAQ e SEO da home | `src/data/home.json` | **Home** |
| Dados da empresa, atendimento, menu, rodapé, botão padrão | `src/data/site.json` | **Configurações do site** |
| Páginas (Quem somos, Cashback, Pix...) | `src/content/paginas/*.md` | **Páginas** |
| Imagens | `public/assets/` | botão de mídia |
| Layout da home | `src/pages/index.astro` | (código) |
| Visual (cores, fontes, espaçamentos) | `src/styles/global.css` | (código) |

## Regras automáticas

- **Campo vazio não aparece.** CNPJ, portaria, e-mail etc. só entram no rodapé, na Quem somos e no schema quando preenchidos.
- **Link para página que não existe é escondido.** Menu e rodapé só mostram páginas publicadas.
- **Rascunho não vai ao ar.** Página com "Rascunho" marcado fica fora do site, do menu e do sitemap.
- **FAQ vira schema sozinho.** O texto visível e o schema FAQPage são gerados do mesmo campo, sempre iguais.
- **Sitemap** (`/sitemap.xml`) é refeito a cada publicação, com a data de atualização de cada página.

## Configuração inicial (uma vez só)

1. **GitHub:** crie a conta em https://github.com e um repositório **privado** chamado `capita10-site`.
2. **Enviar os arquivos:** no repositório, clique em *Add file → Upload files* e arraste o **conteúdo** da pasta `capita10-site` (não a pasta em si). Confira se os arquivos `.pages.yml` e `.nvmrc` subiram (arquivos que começam com ponto às vezes ficam ocultos no computador).
3. **Cloudflare:** em *Workers & Pages → Create → Pages → Connect to Git*, escolha o repositório e configure:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variável de ambiente: `NODE_VERSION` = `24`
4. **Testar** na URL `*.pages.dev` que o Cloudflare criar.
5. **Domínio:** com tudo certo, remova `capita10.fyi` do projeto antigo (upload direto) e adicione no novo em *Custom domains*.
6. **Painel:** entre em https://app.pagescms.org com a conta do GitHub, autorize o acesso ao repositório `capita10-site` e pronto.

## Rotina

Editar no painel → **Save** → o Cloudflare publica sozinho em ~1 minuto.

## Rodar no computador (opcional)

Precisa do Node.js 22.23 ou superior.

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera a pasta dist/
```
