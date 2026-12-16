import slugify from "slugify";
import artigosData from "@/data/artigos.json";

export type Artigo = {
  titulo: string;
  autor: string;
  data: string;
  dataIso: string;
  categoria: string;
  resumo: string;
  tempoLeitura: number;
  conteudo: string[];
  slug: string;
};

//normaliza os slugs
function gerarSlug(titulo: string) {
  return slugify(titulo, {
    lower: true,
    strict: true,
    locale: "pt"
  });
}

//busca todos os artigos
export function getArtigos(): Artigo[] {
  return artigosData.map((artigo) => ({
    ...artigo,
    slug: gerarSlug(artigo.titulo)
  }));
}

//busca artigo pelo slug
export function getArtigoPorSlug(slug: string): Artigo | undefined {
  return getArtigos().find((artigo) => artigo.slug === slug);
}
