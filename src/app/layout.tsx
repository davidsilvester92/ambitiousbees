import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FlyingBees from "@/components/FlyingBees";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ambitiousbees.co.uk"),
  title: "Ambitious Bees | Inclusive SEN Events",
  icons: {
    icon: "/media/ambee1.png",
    apple: "/media/ambee1.png",
  },
  description:
    "Neuroaffirming, inclusive SEN events for families in Hertfordshire. SEN Family Days, after-school sports clubs, birthday parties and more. Founded by David Silvester & Jennifer Frost.",
  keywords: [
    "SEN events Hertfordshire",
    "special educational needs",
    "inclusive events",
    "neuroaffirming",
    "SEN family days",
    "SEN birthday parties",
    "Ambitious Bees",
    "Hertfordshire",
  ],
  openGraph: {
    title: "Ambitious Bees | Inclusive SEN Events",
    description:
      "Creating environments where every child and parent feels welcome, supported, and free from judgement.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fffcf5",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="antialiased">
        <FlyingBees />
        <Header />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
