import type { Metadata } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import { ChatWidget } from "@/components/chat-widget";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TopBar } from "@/components/top-bar";
import { shop } from "@/lib/shop";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const description =
  "AC spare parts shop and refrigeration spare parts in Kajheri, Sector 52, Chandigarh. Split AC PCB, fridge compressor, washing machine parts, PCB repair and IFB repair parts.";

export const metadata: Metadata = {
  metadataBase: new URL(shop.url),
  title: {
    default:
      "Maurya Refrigeration — Washing Machine & Fridge Spare Parts | Chandigarh",
    template: "%s | Maurya Refrigeration",
  },
  description,
  openGraph: {
    title:
      "Maurya Refrigeration — Washing Machine & Fridge Spare Parts | Chandigarh",
    description,
    url: shop.url,
    siteName: shop.name,
    locale: "en_IN",
    type: "website",
  },
  other: {
    "business-profile-verification":
      "6n9zlSFOtvWJsD6n24dh9E0MjKM7Up2cr3-LuzQvD34",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: shop.name,
  url: shop.url,
  telephone: shop.phoneTel,
  email: shop.email,
  image: `${shop.url}/img/hero.png`,
  description,
  address: {
    "@type": "PostalAddress",
    streetAddress: shop.streetAddress,
    addressLocality: "Chandigarh",
    addressRegion: "Chandigarh",
    postalCode: shop.postalCode,
    addressCountry: "IN",
  },
  hasMap: shop.mapUrl,
  areaServed: [
    "Chandigarh",
    "Kajheri",
    "Sector 52",
    "Sector 42",
    "Sector 43",
    "ISBT Chandigarh",
    "Mohali",
    "Panchkula",
    "Zirakpur",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "14:00",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <TopBar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <ChatWidget />
      </body>
    </html>
  );
}
