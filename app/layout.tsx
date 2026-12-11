import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, UnifrakturCook } from "next/font/google";
import { Navbar } from "@/components/ui/navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const introFont = UnifrakturCook({ subsets: ["latin"], weight: "700", variable: "--font-intro" });

export const metadata: Metadata = {
  title: "Khiana Carranza | Information Systems Student",
  description:
    "Khiana Carranza is a 2nd-year Information Systems student interested in technology and software development.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} ${introFont.variable} min-h-screen bg-background text-foreground antialiased`}
      >
        <Navbar />
        <main className="container mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          {children}
        </main>
      </body>
    </html>
  );
}
