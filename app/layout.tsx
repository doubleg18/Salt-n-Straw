import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Salt n Straw | Steaks, Pizza & Ice Cream in Dar es Salaam",
  description:
    "Where every bite tells a story. Premium steaks, handcrafted pizzas, and artisan ice cream in the heart of Dar es Salaam, Tanzania. Book your table today.",
  keywords: [
    "restaurant",
    "Dar es Salaam",
    "Tanzania",
    "steaks",
    "pizza",
    "ice cream",
    "bar",
    "fine dining",
  ],
  openGraph: {
    title: "Salt n Straw | Steaks, Pizza & Ice Cream",
    description:
      "Where every bite tells a story. Premium dining in Dar es Salaam.",
    type: "website",
    locale: "en_US",
    images: ["/images/storefront.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
