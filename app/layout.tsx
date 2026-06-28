import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SENH Thai Massage | 15 Sekunden Spot",
  description: "Animierter Webinhalt für SENH Thai Massage in Kassel.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
