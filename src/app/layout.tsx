import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Great_Vibes,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "XV Años de Luisa Fernanda",
  description:
    "Invitación a la celebración de los XV años de Luisa Fernanda Murillo Chaverra.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body
        className={`${cormorant.variable} ${ebGaramond.variable} ${greatVibes.variable} min-h-full antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
