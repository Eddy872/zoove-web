
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { LanguageProvider } from "@/context/LanguageContext";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zoove.fr"),

  title: {
    default: "Zoove – Services pour animaux",
    template: "%s | Zoove",
  },

  description:
    "Trouvez et réservez des professionnels pour vos animaux : toiletteurs, vétérinaires, pet sitters et éducateurs. Découvrez Animal.IA avec Zoove.",

  applicationName: "Zoove",

  authors: [{ name: "Zoove" }],

  creator: "Zoove",

  publisher: "Zoove",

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

  openGraph: {
    title: "Zoove – Services pour animaux",

    description:
      "Trouvez des professionnels, réservez vos rendez-vous et apprenez à mieux comprendre vos animaux avec Zoove.",

    url: "https://zoove.fr",
    siteName: "Zoove",
    locale: "fr_FR",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Zoove – Services pour animaux",

    description:
      "Réservez des professionnels et découvrez une nouvelle façon de prendre soin de vos animaux.",
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LanguageProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
