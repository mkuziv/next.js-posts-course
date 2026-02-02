import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.scss";

const inter = Inter({subsets: ['latin']})

export const metadata: Metadata = {
  title: "Post",
  description: "Study Next.JS framework",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <nav>
          <h1>My navbar</h1>
        </nav>
        {children}
      </body>
    </html>
  );
}
