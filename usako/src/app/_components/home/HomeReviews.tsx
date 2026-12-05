import { ExternalLink, Star } from "lucide-react";

import { estEmplacement, reviews } from "@/app/_content/reviews";
import { GOOGLE_REVIEWS_URL } from "@/lib/site";

export function HomeReviews() {
  return (
    <section aria-labelledby="avis-clients">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
          Avis clients
        </p>
        <h2
          id="avis-clients"
          className="mt-2 font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
        >
          Ce que mes clients disent
        </h2>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {reviews.map((review) => {
          const emplacement = estEmplacement(review);
          return (
            <li
              key={review.author}
              className={`flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm shadow-[#2b165914] ${
                emplacement
                  ? "border-2 border-dashed border-amber-400"
                  : "border border-[#eadff5]"
              }`}
            >
              <div
                className="flex gap-1 text-[#e0a21a]"
                role="img"
                aria-label={`${review.rating} étoiles sur 5`}
              >
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote
                className={`mt-4 md:min-h-[4.5rem] text-base leading-relaxed ${
                  emplacement ? "italic text-amber-800" : "text-[#1e1236]"
                }`}
              >
                {emplacement ? review.text : `« ${review.text} »`}
              </blockquote>
              <p className="mt-auto pt-5 text-sm text-[#4a3f63]">
                <span className="font-semibold text-[#1e1236]">
                  {review.author}
                </span>
                , {review.role}
              </p>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 text-center">
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c2a8a] underline underline-offset-4 transition hover:text-[#2b1659]"
        >
          Voir tous les avis sur Google
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
