import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ramachandran — Software Developer",
  description:
    "Interactive software engineering portfolio of Ramachandran. Full-stack web development, Python, Flask, Next.js, NestJS, AI chatbots, and automation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}