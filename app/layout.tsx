import type { Metadata } from "next";
import { Poppins, Lato } from "next/font/google";
import "./globals.css";

import { ClientWrapper } from "./ClientWrapper";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  title: "EzForge — Professional 3D Printing & Custom Manufacturing",
  description:
    "EzForge provides professional 3D printing, custom toys, industrial parts and production services. ISO 9001 certified. Get a quote on WhatsApp.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${lato.variable}`}>
      <body className="flex flex-col min-h-screen">
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
