
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://blog-nextjs-exemplo.vercel.app"),
  title: {
    default: "Entrelinhas | Ideias, tecnologia e criatividade",
    template: "%s | Entrelinhas"
  },
  description:
    "Um espaço para compartilhar ideias, explorar tecnologia e descobrir novas perspectivas.",
  openGraph: {
    title: "Entrelinhas",
    description: "Ideias, tecnologia e criatividade em um só lugar.",
    type: "website",
    locale: "pt_BR"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="site-shell">
          <header className="site-header">
            <div className="header-inner">
              <Link
                className="brand"
                href="/"
                aria-label="Entrelinhas, página inicial"
              >
                <span className="brand-mark">e.</span>
                <span>entrelinhas</span>
              </Link>

              <nav className="main-nav" aria-label="Navegação principal">
                <Link href="/">Início</Link>
                <Link href="/#artigos">Artigos</Link>
                <Link href="/#sobre">Sobre</Link>
              </nav>
            </div>
          </header>

          <main>{children}</main>

          <footer className="site-footer">
            <div className="footer-inner">
              <Link className="brand footer-brand" href="/">
                <span className="brand-mark">e.</span>
                <span>entrelinhas</span>
              </Link>
              <p>Ideias que merecem ser lidas.</p>
              <span className="copyright">
                © {new Date().getFullYear()} Entrelinhas
              </span>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
