import "./globals.css";
import { fonts } from "@/lib/fonts";
import { Analytics } from "@vercel/analytics/react";
import { Metadata, Viewport } from "next";
import localFont from "next/font/local";

export const metadata: Metadata = {
  title: "Miniatura de Vídeo para Batalhas de Rima",
  description:
    "Gere uma miniatura de vídeo para sua Batalha de Rima no YouTube",
};

// Barra de status e interface do navegador no celular na mesma cor do topo
// das páginas (o menu), e controles nativos (barras de rolagem, seletor de
// arquivo) no tema escuro
export const viewport: Viewport = {
  themeColor: "#1f2937",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className="[color-scheme:dark]">
      <body className="bg-gray-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
