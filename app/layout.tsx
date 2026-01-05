import type { Metadata } from "next";
import "./globals.css";
import { ClientBody } from "@/components/client-body";

export const metadata: Metadata = {
  title: "Aniruth Ketsakul | FullStack Developer",
  description: "Portfolio of Aniruth Ketsakul - Experienced FullStack Developer with 3+ years of expertise in React.js, Java Spring Boot, and AWS cloud services.",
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
