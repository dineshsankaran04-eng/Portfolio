import type { Metadata, Viewport } from "next";
import { Bangers, Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/content/site";
import "./globals.css";

/*
  ROOT LAYOUT: wraps every page with fonts, navigation and footer.
  Fonts are self-hosted by next/font (no layout shift, no Google requests from visitors).
  To swap a font: change it here only; globals.css picks it up through the CSS variable.
*/
const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
// Comic font for the DINESH name's sound-effect words ("HEY!", "SNAP!")
const comic = Bangers({ variable: "--font-bangers", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName}: ${site.role}`, template: `%s · ${site.shortName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.fullName, locale: "en_IN" },
};

export const viewport: Viewport = {
  themeColor: "#9c0105",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${comic.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <SkipLink />
        <Navigation />
        {/* Pages get room for the fixed navigation, except when they open with the full-screen hero */}
        <main id="main" className="flex-1 pt-16 md:pt-20 has-[>[data-section=hero]]:pt-0">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
