import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/theme-provider";

const heading = Bricolage_Grotesque({
  variable: "--font-heading",
  subsets: ["latin"],
});

const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Carol Ayman | Frontend Developer",
    template: "%s | Carol Ayman",
  },
  description:
    "Carol Ayman Kamel is a Frontend Developer specializing in React.js, Next.js, and TypeScript.",
  openGraph: {
    title: "Carol Ayman | Frontend Developer",
    description: "React.js, Next.js and TypeScript projects. Open to work.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
