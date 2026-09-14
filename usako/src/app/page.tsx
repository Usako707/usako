import Link from "next/link";

import { HeroSection } from "@/app/_components/home/HeroSection";
import { HomeHeader } from "@/app/_components/home/HomeHeader";
import { LocalAreaSection } from "@/app/_components/home/LocalAreaSection";
import { OffersSection } from "@/app/_components/home/OffersSection";
import { PillarsSection } from "@/app/_components/home/PillarsSection";
import { WorksSection } from "@/app/_components/home/WorksSection";
import { FaqSection } from "@/app/_components/home/FaqSection";
import {
  Tabs,
  TabsList,
  TabsPanel,
  TabsTrigger,
} from "@/app/_components/ui/Tabs";
import { JsonLd } from "@/app/_components/JsonLd";
import { faqs } from "@/app/_content/faq";
import { faqJsonLd, HOME_DESCRIPTION, HOME_TITLE, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <div className="relative isolate px-4 pb-24 pt-16 sm:px-6 lg:px-10 lg:pb-28 lg:pt-20">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="halo left-[-6%] top-12 h-56 w-56 bg-[#5ce1ff3d]" />
        <div className="halo right-[-4%] bottom-[-8%] h-64 w-64 bg-[#5ce1ff2a]" />
      </div>

      <HomeHeader />
      <JsonLd data={faqJsonLd(faqs)} />

      <main className="mx-auto mt-14 max-w-6xl space-y-28">
        <HeroSection />

        <LocalAreaSection />

        <section id="explorer" className="space-y-8 border-t border-white/10 pt-14">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-300/80">
              explorer
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Choisissez un onglet
            </h2>
          </div>

          <Tabs
            defaultValue="valeur"
            values={["valeur", "realisations", "offres", "faq"]}
          >
            <TabsList className="justify-center">
              <TabsTrigger value="valeur">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff]" />
                Valeur
              </TabsTrigger>
              <TabsTrigger value="realisations">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ffb3]" />
                Réalisations
              </TabsTrigger>
              <TabsTrigger value="offres">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff80]" />
                Offres
              </TabsTrigger>
              <TabsTrigger value="faq">
                <span className="h-2 w-2 rounded-full bg-[#5ce1ff4d]" />
                FAQ
              </TabsTrigger>
            </TabsList>

            <TabsPanel value="valeur">
              <PillarsSection />
            </TabsPanel>
            <TabsPanel value="realisations">
              <WorksSection />
            </TabsPanel>
            <TabsPanel value="offres">
              <OffersSection />
            </TabsPanel>
            <TabsPanel value="faq">
              <FaqSection />
            </TabsPanel>
          </Tabs>

          <p className="text-center text-sm text-slate-300/70">
            Pages dédiées :{" "}
            <Link
              href="/offres"
              className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
            >
              Offres
            </Link>
            {" · "}
            <Link
              href="/realisations"
              className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
            >
              Réalisations
            </Link>
            {" · "}
            <Link
              href="/creation-site-internet-annecy"
              className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
            >
              Annecy
            </Link>
            {" · "}
            <Link
              href="/creation-site-internet-sillingy"
              className="text-[#5ce1ff] underline underline-offset-2 hover:text-[#7fe7ff]"
            >
              Sillingy
            </Link>
          </p>
        </section>
      </main>
    </div>
  );
}
