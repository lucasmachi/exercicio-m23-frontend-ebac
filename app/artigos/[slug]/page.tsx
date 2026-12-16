import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArtigoPorSlug, getArtigos } from "@/lib/artigos";

type ArtigoPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

//gera as rotas durante o build
export function generateStaticParams() {
  return getArtigos().map((artigo) => ({
    slug: artigo.slug
  }));
}

//mantém a geração estática
export const dynamic = "force-static";
export const dynamicParams = false;

//gera seo por artigo
export async function generateMetadata({
  params
}: ArtigoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artigo = getArtigoPorSlug(slug);

  if (!artigo) {
    return {
      title: "Artigo não encontrado",
      description: "O artigo solicitado não está disponível."
    };
  }

  return {
    title: artigo.titulo,
    description: artigo.resumo,
    authors: [{ name: artigo.autor }],
    openGraph: {
      title: artigo.titulo,
      description: artigo.resumo,
      type: "article",
      publishedTime: artigo.dataIso,
      authors: [artigo.autor]
    }
  };
}

export default async function ArtigoPage({ params }: ArtigoPageProps) {
  const { slug } = await params;
  const artigo = getArtigoPorSlug(slug);

  if (!artigo) {
    notFound();
  }

  return (
    <article className="post-page">
      <div className="post-hero">
        <div className="post-hero-inner">
          <Link className="back-link" href="/">
            <span aria-hidden="true">←</span> Voltar para o início
          </Link>
          <span className="category-tag">{artigo.categoria}</span>
          <h1>{artigo.titulo}</h1>
          <p className="post-summary">{artigo.resumo}</p>
          <div className="post-byline">
            <span>Por <strong>{artigo.autor}</strong></span>
            <span>{artigo.data}</span>
            <span>{artigo.tempoLeitura} min de leitura</span>
          </div>
        </div>
      </div>

      <div className="post-layout">
        <div className="post-cover" aria-hidden="true">
          <span className="cover-symbol">e.</span>
          <span className="cover-label">{artigo.categoria}</span>
        </div>
        <div className="post-body">
          {artigo.conteudo.map((paragrafo, index) => (
            <p key={`${artigo.slug}-${index}`}>{paragrafo}</p>
          ))}
          <div className="post-end">
            <span>FIM DA LEITURA</span>
            <span className="post-end-mark">✳</span>
          </div>
          <Link className="text-link" href="/">
            <span aria-hidden="true">←</span> Voltar para todos os artigos
          </Link>
        </div>
      </div>
    </article>
  );
}
