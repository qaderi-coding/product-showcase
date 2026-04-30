import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samoon Technology — B2B Tech Products",
  description:
    "B2B supplier of printers, scanners, and POS systems in Afghanistan. Local stock, no MOQ, fast delivery.",
  openGraph: {
    siteName: "Samoon Technology",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
