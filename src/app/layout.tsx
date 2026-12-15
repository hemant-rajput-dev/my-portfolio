
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hemant Rajput Senior Software Engineer & Solution Architect",
  description:
    "Professional portfolio of a Senior Software Engineer, Solution Architect and AI Engineer with 11+ years of experience.",

  openGraph: {
    title: "Hemant Rajput | Software Engineer",
    description:
      "Software Engineering, Architecture and AI Engineering Portfolio.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
