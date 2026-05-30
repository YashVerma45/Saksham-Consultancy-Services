import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { CallbackProvider } from "@/components/providers/CallbackProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jost",
});

export const metadata: Metadata = {
  title: "Saksham Consultancy Services | Premium Business Consulting",
  description:
    "Premium consultancy services in Lucknow, India — management, finance, IT, HR, and more. Pan-India expertise.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable}`}>
      <body className="font-body antialiased">
        <SessionProvider>
          <CallbackProvider>
            <Navbar />
            <main className="min-h-screen pt-[72px]">{children}</main>
            <Footer />
            <WhatsAppButton />
          </CallbackProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
