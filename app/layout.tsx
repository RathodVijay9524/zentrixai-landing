import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ZentrixAI - AI-Powered Enterprise Solutions",
    template: "%s | ZentrixAI",
  },
  description:
    "Transform your business with ZentrixAI's intelligent ERP solutions. Hospital ERP, School ERP, Petrol Pump ERP, and Hotel PMS - all powered by cutting-edge AI.",
  keywords: [
    "ERP",
    "Hospital Management",
    "School ERP",
    "Petrol Pump Software",
    "Hotel PMS",
    "AI Solutions",
    "Enterprise Software",
    "India",
  ],
  authors: [{ name: "ZentrixAI" }],
  creator: "ZentrixAI",
  metadataBase: new URL("https://zentrixai.cloud"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://zentrixai.cloud",
    siteName: "ZentrixAI",
    title: "ZentrixAI - AI-Powered Enterprise Solutions",
    description:
      "Transform your business with intelligent ERP solutions for Healthcare, Education, Fuel Retail, and Hospitality.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ZentrixAI - Enterprise Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZentrixAI - AI-Powered Enterprise Solutions",
    description:
      "Transform your business with intelligent ERP solutions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const theme = localStorage.getItem('theme');
                if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
