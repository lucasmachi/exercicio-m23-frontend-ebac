# Entrelinhas — blog com Next.js App Router

Projeto de blog desenvolvido com Next.js, TypeScript e App Router. Os artigos são armazenados em JSON local e as páginas individuais são geradas estaticamente.

## Requisitos

- Node.js 20.9 ou superior
- npm

## Executar localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Validar a versão de produção

```bash
npm run build
npm run start
```

O comando `npm run build` gera as páginas dos artigos usando `generateStaticParams`.

## Estrutura

```text
app/
  artigos/
    [slug]/
      page.tsx
  globals.css
  layout.tsx
  not-found.tsx
  page.tsx
data/
  artigos.json
lib/
  artigos.ts
```

## Como adicionar artigos

Edite `data/artigos.json` e adicione um objeto seguindo a estrutura dos artigos existentes:

- `titulo`: título do artigo; também é usado para gerar o slug.
- `autor`: nome do autor.
- `data`: data exibida na página.
- `dataIso`: data no formato ISO, usada nos metadados.
- `categoria`: categoria do artigo.
- `resumo`: resumo usado na listagem e no SEO.
- `tempoLeitura`: estimativa em minutos.
- `conteudo`: lista de parágrafos.

O slug é gerado automaticamente com a biblioteca `slugify`. Evite títulos duplicados, pois eles gerariam a mesma URL.

## Estratégia de renderização

A rota `app/artigos/[slug]/page.tsx` usa:

- `generateStaticParams()` para informar os slugs conhecidos durante o build.
- `dynamic = "force-static"` para manter a geração estática.
- `dynamicParams = false` para não aceitar slugs que não foram gerados no build.
- `generateMetadata()` para criar título, descrição e Open Graph por artigo.

Os dados são importados do JSON no servidor. Não há `useEffect` nem busca no navegador.

## Publicar na Vercel

1. Crie um repositório público no GitHub.
2. Envie os arquivos deste projeto para o repositório.
3. Entre na Vercel e importe o repositório.
4. Mantenha as configurações padrão de Next.js.
5. Clique em **Deploy**.
6. Após a publicação, teste a página inicial e pelo menos duas URLs de artigos.

O projeto não exige variáveis de ambiente nem serviços externos.

## Ajuste recomendado antes do deploy

Em `app/layout.tsx`, substitua `https://blog-nextjs-exemplo.vercel.app` pelo domínio real depois que a Vercel fornecer a URL. Isso configura corretamente a URL base usada nos metadados Open Graph.
