
import type { Metadata } from "next";
import { Manrope, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";
import "./intro.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Maurice Kabubu | Software Developer & Builder",
    template: "%s | Maurice Kabubu",
  },
  description:
    "I build practical software products, business systems, web applications and AI-powered solutions that solve real problems.",
  applicationName: "Maurice Kabubu",
  keywords: [
    "Maurice Kabubu",
    "Software Developer",
    "Backend Development",
    "Python",
    "Django",
    "Web Applications",
    "Business Software",
    "AI Automation",
  ],
  authors: [{ name: "Maurice Kabubu" }],
  openGraph: {
    title: "Maurice Kabubu | Building Software That Solves Real Problems",
    description:
      "Explore software products, business systems and AI-powered solutions built by Maurice Kabubu.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning  className="min-h-screen flex flex-col font-sans antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
