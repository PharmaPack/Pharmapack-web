import "./globals.css";
import { Merriweather, Urbanist } from "next/font/google";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import MotionProvider from "./components/MotionProvider";
import { COMPANY_NAME, SITE_URL, siteOpenGraph } from "@/data/company";

// Both are variable fonts, so every weight the design uses is available.
const merriweather = Merriweather({
  subsets: ["latin"],
  variable: "--font-merriweather",
});
const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY_NAME} | Toll Manufacturing & Private Label in Egypt`,
    template: "%s | Pharmapack",
  },
  description:
    "Toll manufacturing and private label partner for pharmaceutical, cosmeceutical and healthcare products, based in 6th of October City, Egypt, since 2003.",
  openGraph: siteOpenGraph,
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${merriweather.variable} ${urbanist.variable}`}
      data-scroll-behavior="smooth"
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand-red"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
