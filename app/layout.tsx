import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { GlobalAddButton } from "@/components/GlobalAddButton";
import { SecureAuth } from "@/components/SecureAuth";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hardware Nation Content Command Center",
  description: "Internal content operations dashboard for Hardware Nation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <ThemeProvider>
          <SecureAuth>
            {children}
            <GlobalAddButton />
          </SecureAuth>
        </ThemeProvider>
      </body>
    </html>
  );
}
