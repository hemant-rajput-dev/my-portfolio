
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://hemantfullstack.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Hemant Rajput | Senior Full Stack Engineer & Solution Architect",
    template: "%s | Hemant Rajput",
  },

  description:
    "Explore Hemant Rajput's professional portfolio. Senior Full Stack Engineer and Software Consultant with 10+ years of experience in enterprise software, cloud architecture, Node.js, React, Angular, TypeScript and AI engineering.",

  applicationName: "Hemant Rajput Portfolio",

  authors: [
    {
      name: "Hemant Rajput",
      url: siteUrl,
    },
  ],

  creator: "Hemant Rajput",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Hemant Rajput | Senior Full Stack Engineer & Solution Architect",
    description:
      "10+ years of experience building scalable enterprise platforms, cloud-native applications and AI-enabled solutions.",
    url: siteUrl,
    siteName: "Hemant Rajput Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Hemant Rajput | Senior Full Stack Engineer",
    description:
      "Senior Full Stack Engineer, Software Consultant and AI Engineer. Explore my professional portfolio.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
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
