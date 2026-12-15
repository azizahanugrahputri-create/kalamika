import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kalamika | Belajar Bahasa Arab dengan Percakapan",
  description:
    "Belajar bahasa Arab dari percakapan sehari-hari. Kenali mufrodat, dengarkan pelafalan, dan latih maharah kalam secara bertahap.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
