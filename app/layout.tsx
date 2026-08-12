import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://manishadha.com"),
  title: "Maanishadha Films — We Build Worlds",
  description:
    "A Kerala-based creative film collective creating music videos, commercials, branded content, and cinematic visual campaigns.",
  openGraph: {
    title: "Maanishadha Films — We Build Worlds",
    description: "Culturally rooted films with purpose, originality, and lasting impact.",
    images: [{ url: "/images/directing.jpg", width: 2730, height: 4096 }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-canvas">
      <body className="bg-canvas font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
