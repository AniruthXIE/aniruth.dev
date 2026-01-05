import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "@/components/client-body";

export const metadata: Metadata = {
  title: "Aniruth Ketsakul | FullStack Developer",
  description: "Portfolio of Aniruth Ketsakul - Experienced FullStack Developer with 3+ years of expertise in React.js, Next.js, Java Spring Boot, and AWS cloud services.",
  keywords: ["FullStack Developer", "React", "Next.js", "Java", "Spring Boot", "AWS", "TypeScript", "Node.js", "Portfolio"],
  authors: [{ name: "Aniruth Ketsakul", url: "https://github.com/aniruth" }],
  creator: "Aniruth Ketsakul",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aniruth.dev",
    title: "Aniruth Ketsakul | FullStack Developer",
    description: "Portfolio of Aniruth Ketsakul - Experienced FullStack Developer with 3+ years of expertise in React.js, Next.js, Java Spring Boot, and AWS cloud services.",
    siteName: "Aniruth Ketsakul Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aniruth Ketsakul - FullStack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aniruth Ketsakul | FullStack Developer",
    description: "Portfolio of Aniruth Ketsakul - Experienced FullStack Developer with 3+ years of expertise in React.js, Next.js, Java Spring Boot, and AWS cloud services.",
    images: ["/og-image.png"],
    creator: "@aniruth",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
