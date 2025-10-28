import type { Metadata } from "next";
import "./globals.css";
import { AosInit } from "@/components/aos";


export const metadata: Metadata = {
  title: "petdev",
  description: "Bapolo Estúdio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased`}
      >
        {children}
        <AosInit />
      </body>
    </html>
  );
}
