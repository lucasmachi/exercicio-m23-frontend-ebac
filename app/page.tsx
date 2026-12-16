import Link from "next/link";
import { getArtigos } from "@/lib/artigos";

export default function HomePage() {
  const artigos = getArtigos();
  const destaque = artigos[0];
  const recentes = artigos.slice(1);

  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <span className="eyebrow">UM BLOG SOBRE IDEIAS</span>
          <h1>Conhecimento para<br /><span>ir além do óbvio.</span></h1>
          <p>
            Reflexões, descobertas e conversas sobre tecnologia,
            criatividade e o mundo ao nosso redor.
          </p>
          <a className="text-link hero-link" href="#artigos">
            Explore os artigos <span aria-hidden="true">↓</span>
          </a>
          <div className="hero-decoration" aria-hidden="true">e.</div>
        </div>
      </section>

      <section className="articles-section section-wrap" id="artigos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">LEITURA EM DESTAQUE</span>
            <h2>Histórias e ideias</h2>
          </div>
          <span className="article-count">{artigos.length} artigos publicados</span>
        </div>

        {destaque && (
          <article className="featured-card">
            <div className="featured-art" aria-hidden="true">
              <span className="art-orbit orbit-one" />
              <span className="art-orbit orbit-two" />
              <span className="art-core">e.</span>
              <span className="art-caption">LEIA · PENSE · DESCUBRA</span>
            </div>
            <div className="featured-content">
              <span className="category-tag">{destaque.categoria}</span>
              <h3>
                <Link href={`/artigos/${destaque.slug}`}>{destaque.titulo}</Link>
              </h3>
              <p>{destaque.resumo}</p>
              <div className="article-meta">
                <span>Por {destaque.autor}</span>
                <span>{destaque.data}</span>
                <span>{destaque.tempoLeitura} min de leitura</span>
              </div>
              <Link className="text-link" href={`/artigos/${destaque.slug}`}>
                Ler artigo <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        )}

        <div className="article-grid">
          {recentes.map((artigo, index) => (
            <article className="article-card" key={artigo.slug}>
              <div className={`card-art card-art-${index + 1}`} aria-hidden="true">
                <span>{String(index + 2).padStart(2, "0")}</span>
                <i />
              </div>
              <div className="card-content">
                <span className="category-tag">{artigo.categoria}</span>
                <h3>
                  <Link href={`/artigos/${artigo.slug}`}>{artigo.titulo}</Link>
                </h3>
                <p>{artigo.resumo}</p>
                <div className="article-meta">
                  <span>{artigo.data}</span>
                  <span>{artigo.tempoLeitura} min</span>
                </div>
                <Link className="text-link" href={`/artigos/${artigo.slug}`}>
                  Continuar lendo <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="sobre">
        <div className="about-inner">
          <span className="eyebrow">UM POUCO SOBRE NÓS</span>
          <h2>Curiosidade é o começo de toda descoberta.</h2>
          <p>
            O Entrelinhas é um espaço independente para compartilhar
            conhecimento de forma acessível, conectar ideias e incentivar
            novas perguntas.
          </p>
        </div>
      </section>
    </>
  );
}
