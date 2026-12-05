import { HomeCta } from "@/app/_components/home/HomeCta";
import { HomeFaq } from "@/app/_components/home/HomeFaq";
import { HomeHero } from "@/app/_components/home/HomeHero";
import { HomeOffers } from "@/app/_components/home/HomeOffers";
import { HomeReviews } from "@/app/_components/home/HomeReviews";
import { HomeTechSection } from "@/app/_components/home/HomeTechSection";
import { HomeWorks } from "@/app/_components/home/HomeWorks";
import { LocalVisibilitySection } from "@/app/_components/home/LocalVisibilitySection";
import { JsonLd } from "@/app/_components/JsonLd";
import { faqs } from "@/app/_content/faq";
import {
  faqJsonLd,
  HOME_DESCRIPTION,
  HOME_TITLE,
  pageMetadata,
} from "@/lib/site";
import { getVisibleWorks } from "@/lib/works";

export const metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  path: "/",
});

// Les realisations viennent de la base : la page est regeneree toutes les
// heures (le script strip-isr-prerender.mjs gere le build sans base).
export const revalidate = 3600;

export default async function Home() {
  const works = await getVisibleWorks();

  return (
    <div className="bg-[#fdf8f1]">
      <JsonLd data={faqJsonLd(faqs)} />
      <HomeHero />

      <main className="relative -mt-12 rounded-t-[40px] bg-[#fdf8f1] sm:-mt-14">
        <div className="mx-auto max-w-6xl space-y-20 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-10">
          <LocalVisibilitySection />
          <HomeWorks works={works} />
          <HomeReviews />
          <HomeOffers />
          <HomeTechSection />
          <HomeFaq />
        </div>
        <HomeCta />
      </main>
    </div>
  );
}
