import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "K9 Pet Shop – Everything Your Pet Needs",
  description:
    "K9 is your one-stop shop for pet food, toys, accessories, and more. Quality products for dogs, cats, birds, fish, and small pets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.className} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-stone-800 antialiased">
        {children}
      </body>
    </html>
  );
}
