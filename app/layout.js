import { Nunito, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/providers/provider";

const nunito= Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Facepedia",
  description: "Connect, share and discover on Facepedia.",

  keywords: ["Facepedia", "social media", "friends", "community"],

  authors: [
    {
      name: "Muskan",
      url: "https://example.com/muskan",
    },
    {
      name: "Rohan",
      url: "https://example.com/rohan",
    },
  ],

  creator: "Muskan Mansoori",
  publisher: "Facepedia",

  applicationName: "Facepedia",

  generator: "Next.js",

  referrer: "origin-when-cross-origin",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
  },

  openGraph: {
    title: "Facepedia",
    description: "Connect, share and discover on Facepedia.",
    siteName: "Facepedia",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Facepedia",
    description: "Connect, share and discover on Facepedia.",
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
        {children}
        <Toaster
  position="top-right"
  reverseOrder={false}
/>
</AuthProvider>
        </body>
    </html>
  );
}
