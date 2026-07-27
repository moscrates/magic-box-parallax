import type { Metadata } from "next";
import { Nunito, Space_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const metadataBase = new URL(`${protocol}://${host}`);

  return {
    metadataBase,
    title: "Magic Box — Dulce Universo",
    description:
      "Una experiencia interactiva de color, calma y pequeñas sorpresas.",
    openGraph: {
      title: "Magic Box — Dulce Universo",
      description: "Una pequeña caja. Un gran universo.",
      images: [{ url: "/og.png", width: 1734, height: 907 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Magic Box — Dulce Universo",
      description: "Una pequeña caja. Un gran universo.",
      images: ["/og.png"],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${nunito.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
