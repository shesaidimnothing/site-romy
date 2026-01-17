import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pour Romy 💕",
  description: "Un message d'amour",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
