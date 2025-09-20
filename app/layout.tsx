import type { Metadata } from "next";
import "../app/globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
//import SplashScreen from "@/components/ui/splashscreen";

export const metadata: Metadata = {
  title: 'Richartistique | Steve McQueen Eyewear',
  description: 'Balmain Blackout Rendition by MJ Ríchards',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body
        className={`bg-neutral-50 antialiased`}
      >
        <main>
          <Navbar />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}