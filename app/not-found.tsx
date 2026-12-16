import Link from "next/link";

export default function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">ERRO 404</span>
      <h1>Essa página saiu<br />das entrelinhas.</h1>
      <p>Não encontramos o artigo que você está procurando.</p>
      <Link className="button-link" href="/">Voltar para o início</Link>
    </section>
  );
}
