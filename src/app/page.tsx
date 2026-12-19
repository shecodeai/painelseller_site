import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Script from "next/script";
import "./landing.css";

// Landing do lançamento (PS-245). O HTML vem do gabarito aprovado (src/landing/body.html) e é servido já pronto:
// textos, preços e links estão no HTML estático, sem depender de JavaScript. O public/landing.js só cuida das
// interações (abas, ciclo do plano, dúvidas, vídeo). Preços fixos por enquanto; alinhar com o back antes de publicar.

export const dynamic = "force-static";

const TITLE = "Painel Seller · Acompanhe suas vendas na Amazon";
const DESCRIPTION =
  "Monitor de Vendas grátis para vendedores Amazon Brasil: vendas de hoje em tempo real, taxas, repasses, pedidos e ranking de produtos.";
const URL = "https://www.painelseller.com.br";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Painel Seller",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${URL}/#organization`,
      name: "Painel Seller Tecnologia LTDA",
      url: URL,
      email: "contato@painelseller.com.br",
    },
    {
      "@type": "SoftwareApplication",
      name: "Painel Seller",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: DESCRIPTION,
      publisher: { "@id": `${URL}/#organization` },
    },
  ],
};

export default function LandingPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "src/landing/body.html"), "utf8");

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      {/* eslint-disable-next-line react/no-danger */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src="/landing.js" strategy="afterInteractive" />
    </>
  );
}
