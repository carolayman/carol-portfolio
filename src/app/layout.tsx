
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
  metadataBase: new URL("https://carol-portfolio-blue.vercel.app"),
  title: {
    default: "Carol Ayman | Junior Frontend Developer (React / Next.js)",
    template: "%s | Carol Ayman",
  },
  description:
    "Carol Ayman Kamel is a Junior Frontend Developer specializing in React.js, Next.js, and TypeScript.",
  openGraph: {
    title: "Carol Ayman | Junior Frontend Developer (React / Next.js)",
    description:
      "React.js, Next.js and TypeScript projects. Open to work as a Junior Frontend Developer.",
    url: "https://carol-portfolio-blue.vercel.app",
    siteName: "Carol Ayman Portfolio",
    images: [
      {
        url: "/opengraph.png",
        width: 1200,
        height: 630,
        alt: "Carol Ayman - Junior Frontend Developer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carol Ayman | Junior Frontend Developer (React / Next.js)",
    description:
      "React.js, Next.js and TypeScript projects. Open to work as a Junior Frontend Developer.",
    images: ["/opengraph.png"],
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
