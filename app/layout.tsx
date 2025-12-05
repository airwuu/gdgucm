import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DotMatrix from "./components/DotMatrix";
import { ThemeProvider } from "./components/ThemeProvider";
import ThemeToggle from "./components/ThemeToggle";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GDG on Campus @ UC Merced",
  description: "student-run club at uc merced",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300`}
      >
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
          <DotMatrix className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
          {children}
          <ThemeToggle />
        </ThemeProvider>
      </body>
    </html>
  );
}
