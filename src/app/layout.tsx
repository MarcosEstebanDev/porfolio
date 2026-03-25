import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Marcos Esteban — Full Stack Developer",
  description:
    "Portfolio de Marcos Esteban, desarrollador Full Stack especializado en NestJS, Angular y arquitecturas SaaS multi-tenant.",
  keywords: ["Full Stack Developer", "NestJS", "Angular", "TypeScript", "SaaS", "Argentina"],
  openGraph: {
    title: "Marcos Esteban — Full Stack Developer",
    description: "Construyo productos SaaS escalables con arquitecturas limpias.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a]`}>
        {children}
      </body>
    </html>
  );
}
