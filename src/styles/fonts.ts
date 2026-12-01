import { Bricolage_Grotesque, Instrument_Sans, Montserrat, Playfair_Display, Source_Serif_4 } from "next/font/google";

/**
 * All under the SIL Open Font License, downloaded by Next.js at build time and
 * served from our own domain.
 * From the BoostHer brand guide:
 * - Playfair Display: headings, with italic accent words.
 * - Source Serif 4: body text (the guide's Times New Roman, made for screens).
 * - Montserrat: small caps labels and buttons.
 * From the Boost Turku site, so the two sites feel related:
 * - Instrument Sans: the header navigation.
 * - Bricolage Grotesque: the links in the phone menu.
 */
const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  axes: ["opsz"],
  variable: "--font-source-serif",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  variable: "--font-instrument",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  variable: "--font-bricolage",
  display: "swap",
});

export const fontVariables = [playfair, sourceSerif, montserrat, instrumentSans, bricolage].map((f) => f.variable).join(" ");
