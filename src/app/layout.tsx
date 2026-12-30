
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
    default: "Carol Ayman | Junior Software Engineer (React / Next.js)",
    template: "%s | Carol Ayman",
  },
  description:
    "Carol Ayman Kamel is a Junior Software Engineer working with Python, Django REST Framework, React.js and Next.js.",
  openGraph: {
    title: "Carol Ayman | Junior Software Engineer (React / Next.js)",
    description:
      "Python, Django, React.js and Next.js projects. Open to work as a Junior Software Engineer.",
    url: "https://carol-portfolio-blue.vercel.app",
    siteName: "Carol Ayman Portfolio",
    images: [
      {
        url: "/opengraph-v2.png",
        width: 1200,
        height: 630,
        alt: "Carol Ayman - Junior Software Engineer (React / Next.js)",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carol Ayman | Junior Software Engineer (React / Next.js)",
    description:
      "Python, Django, React.js and Next.js projects. Open to work as a Junior Software Engineer.",
    images: ["/opengraph-v2.png"],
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
