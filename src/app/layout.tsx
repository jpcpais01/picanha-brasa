import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Picanha & Brasa | Steakhouse Premium",
  description: "Sinta a alma do fogo. A melhor picanha grelhada sobre brasa de carvalho, servida com paixão e autenticidade. Reserve a sua mesa em Lisboa.",
  keywords: ["Picanha", "Brasa", "Steakhouse Premium", "Restaurante de Carne", "Lisboa", "Grelhados", "Reservar Mesa"],
  authors: [{ name: "Picanha & Brasa" }],
  openGraph: {
    title: "Picanha & Brasa | Steakhouse Premium",
    description: "Sinta a alma do fogo. A melhor picanha grelhada sobre brasa de carvalho, servida com paixão.",
    type: "website",
    locale: "pt_PT",
    url: "https://picanhabrasa.pt",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-PT"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-[#0e0c0b] text-[#f7f4f0] font-sans selection:bg-[#c85a32] selection:text-white flex flex-col">
        {children}
      </body>
    </html>
  );
}

