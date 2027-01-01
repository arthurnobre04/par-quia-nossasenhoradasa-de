import type { Metadata } from "next";
import "./globals.css";
import "./entry.css";

export const metadata: Metadata = {
  title: "Paróquia Nossa Senhora da Saúde",
  description: "Conheça a história, a programação e a vida pastoral da Paróquia Nossa Senhora da Saúde.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}