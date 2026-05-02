import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hirify — Recrutement Intelligent",
  description: "Automatisez le tri de CVs et classez vos candidats grâce à l'IA",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
