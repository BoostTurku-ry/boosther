import Image from "next/image";
import { Container, labelClass } from "@/components/ui";
import { boostHer, boostHerNav } from "@/content/boosther";
import { cn } from "@/lib/cn";

export function Footer() {
  return (
    <footer className="bg-wine text-blush">
      <Container className="grid gap-10 border-b border-blush/20 pt-14 pb-10 lg:grid-cols-[1fr_auto] lg:items-start">
        <div>
          <Image src="/images/logo-white.png" alt="BoostHer" width={720} height={292} className="h-auto w-44" />
          <p className="mt-5 max-w-[26em] text-blush/80">Empowering women and minorities to become entrepreneurs.</p>
          <a href={`mailto:${boostHer.email}`} className="mt-4 inline-block underline decoration-blush/40 underline-offset-4 hover:decoration-blush">
            {boostHer.email}
          </a>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
          {[...boostHerNav, { label: "Instagram", href: boostHer.instagram }].map((item) => (
            <a
              key={item.href}
              href={item.href}
              {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(labelClass, "tracking-[0.08em] opacity-85 hover:opacity-100")}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
      <Container className="flex flex-col gap-2 py-6 font-label text-[11.5px] tracking-[0.04em] text-blush/65 sm:flex-row sm:justify-between">
        <p>
          BoostHer is a concept under{" "}
          <a href={boostHer.boostSite} className="text-blush underline decoration-blush/40 underline-offset-4 hover:decoration-blush">
            Boost Turku
          </a>
          .
        </p>
        <p>
          © Boost Turku ry ·{" "}
          <a href={`${boostHer.boostSite}/privacy`} className="hover:text-blush">
            Privacy
          </a>
        </p>
      </Container>
    </footer>
  );
}
