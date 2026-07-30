import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ADIB ILYAS | Freelance Full-Stack Developer & UI/UX Designer",
  description:
    "Dedicated digital product specialist focused on creating innovative and aesthetic software solutions. Specializing in full-stack web development and user-centered design.",
  keywords: [
    "Adib Ilyas",
    "Full-Stack Developer",
    "UI/UX Designer",
    "Freelance Web Developer",
    "Next.js 15",
    "React",
    "Tailwind CSS",
    "Medan Developer",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} ${jetbrains.variable} font-sans antialiased bg-[#FAF9F6] dark:bg-[#121110] text-[#1A1A1A] dark:text-[#F5F2EB]`}
      >
        {children}
      </body>
    </html>
  );
}
