import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://quiropraxiaribeiraopreto.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Quiropraxia Ribeirão Preto | Dra. Jessica Ferreguetti",
    template: "%s | Quiropraxia Ribeirão Preto",
  },
  description:
    "Clínica de quiropraxia em Ribeirão Preto com a Dra. Jessica Ferreguetti. Tratamento para dores na coluna, hérnia de disco, dores cervicais e lombares. Mais de 11 mil atendimentos.",
  keywords: [
    "quiropraxia Ribeirão Preto",
    "quiropraxista Ribeirão Preto",
    "dor na coluna",
    "hérnia de disco",
    "dor lombar",
    "dor cervical",
    "Jessica Ferreguetti",
  ],
  authors: [{ name: "Quiropraxia Ribeirão Preto" }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: "Quiropraxia Ribeirão Preto",
    title: "Quiropraxia Ribeirão Preto | Dra. Jessica Ferreguetti",
    description:
      "Cuidado especializado para sua coluna e qualidade de vida. Conheça o método de atendimento da Dra. Jessica Ferreguetti em Ribeirão Preto.",
    images: [{ url: "/images/jessica-ferreguetti-perfil.jpg", width: 871, height: 1024 }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
