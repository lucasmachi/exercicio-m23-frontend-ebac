# Entrelinhas — blog com Next.js App Router

Projeto de blog desenvolvido com Next.js, TypeScript e App Router. Os artigos são armazenados em JSON local e as páginas individuais são geradas estaticamente.

**Deploy:** https://entrelinhas-ebac.vercel.app/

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

## Testes e qualidade de código

O projeto utiliza ESLint para análise estática do código e o test runner nativo do Node.js para executar testes automatizados.

Para executar as verificações:

```bash
npm run lint
npm run test
npm run build
```

Os testes verificam:

- Existência de artigos cadastrados.
- Presença dos campos obrigatórios.
- Unicidade dos slugs.
- Validade dos parágrafos dos artigos.

## Integração Contínua (CI)

O projeto utiliza GitHub Actions para automatizar a validação do código.

O workflow está localizado em `.github/workflows/main.yml` e é executado automaticamente em:

- Push na branch `main`.
- Pull Requests direcionados à branch `main`.

Durante a execução, são realizadas as seguintes etapas:

1. Checkout do repositório.
2. Configuração do Node.js.
3. Instalação das dependências com `npm ci`.
4. Execução do ESLint.
5. Execução dos testes automatizados.
6. Build de produção.

## Entrega Contínua (CD)

O deploy é realizado automaticamente pela integração entre GitHub e Vercel.

A branch `main` está configurada como branch de produção na Vercel. Assim, novos commits enviados para essa branch acionam um novo deploy.

**URL de produção:** https://entrelinhas-ebac.vercel.app/

## Estrutura

```text
.github/
  workflows/
    main.yml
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
tests/
  artigos.test.mjs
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

## Publicação na Vercel

O projeto está hospedado na Vercel e conectado ao repositório GitHub.

Para configurar uma nova publicação:

1. Importe o repositório do projeto na Vercel.
2. Mantenha as configurações padrão de Next.js.
3. Configure `main` como branch de produção.
4. Realize o deploy inicial.

Após a configuração, os novos commits enviados para `main` acionam automaticamente uma nova publicação.

O projeto não exige variáveis de ambiente nem serviços externos.
