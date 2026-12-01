import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  BoostHerAbout,
  BoostHerAudience,
  BoostHerEvents,
  BoostHerFaq,
  BoostHerHero,
  BoostHerJoin,
  BoostHerMoments,
  BoostHerOffer,
  BoostHerPartners,
  BoostHerQuote,
  BoostHerWhy,
} from "@/components/Sections";
import { boostHer } from "@/content/boosther";
import { getPastEvents, getUpcomingEvents, type LumaEvent } from "@/lib/luma";

const isBoostHer = (e: LumaEvent) => boostHer.eventMatch.test(`${e.series ?? ""} ${e.title}`);

export default async function Home() {
  const [upcoming, past] = await Promise.all([getUpcomingEvents(), getPastEvents()]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:font-label focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1 overflow-x-clip">
        <div id="top" />
        <BoostHerHero />
        <BoostHerWhy />
        <BoostHerAbout />
        <BoostHerOffer />
        <BoostHerEvents upcoming={(upcoming ?? []).filter(isBoostHer)} past={past.filter(isBoostHer).slice(0, 5)} />
        <BoostHerMoments />
        <BoostHerQuote />
        <BoostHerAudience />
        <BoostHerFaq />
        <BoostHerJoin />
        <BoostHerPartners />
      </main>
      <Footer />
    </>
  );
}
