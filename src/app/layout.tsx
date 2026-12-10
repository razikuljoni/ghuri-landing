import type { Metadata } from "next";
import { Gabarito, Hind_Siliguri, Titan_One } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const titan = Titan_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-titan",
  display: "swap",
});

const gabarito = Gabarito({
  subsets: ["latin"],
  variable: "--font-gabarito",
  display: "swap",
});

const hind = Hind_Siliguri({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Ghuri — The money app for Bangladeshi freelancers",
  description:
    "Bill clients abroad, get paid in dollars, spend in taka. Ghuri is a demo concept for freelancers in Dhaka — invoice to paid in one tap, with a tax pot that saves itself.",
  openGraph: {
    title: "Ghuri — Bill it. Get paid. Go fly.",
    description:
      "The money app for Bangladeshi freelancers. Bill clients abroad, get paid in dollars, spend in taka. Demo concept — no real money moves.",
    url: SITE_URL,
    siteName: "Ghuri",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghuri — Bill it. Get paid. Go fly.",
    description:
      "The money app for Bangladeshi freelancers. Bill clients abroad, get paid in dollars, spend in taka. Demo concept — no real money moves.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${titan.variable} ${gabarito.variable} ${hind.variable} h-full antialiased`}>
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:border-[2.5px] focus:border-ink focus:bg-paper focus:px-5 focus:py-2.5 focus:font-extrabold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
