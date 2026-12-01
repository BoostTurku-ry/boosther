import type { Metadata } from "next";
import { boostHer, boostHerPhotos } from "@/content/boosther";
import { themeInitScript } from "@/lib/theme";
import { fontVariables } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "BoostHer — Women & minorities in entrepreneurship",
  description: boostHer.intro,
  metadataBase: new URL("https://boosther.boostturku.com"),
  openGraph: {
    title: "BoostHer: Women & minorities in entrepreneurship",
    description: "Events, workshops and networking in Turku that lower the threshold for joining the startup community.",
    siteName: "BoostHer",
    type: "website",
    locale: "en_FI",
    images: [boostHerPhotos.brunchTable.src],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${fontVariables} h-full`}>
      <head>
        {/* Applies the saved theme (light by default) before first paint, so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
