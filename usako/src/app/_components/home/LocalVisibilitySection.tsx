import { KeyRound, MapPin, Search, Wrench } from "lucide-react";

const points = [
  {
    icon: KeyRound,
    title: "Un site qui est à vous",
    text: "Votre nom de domaine est à votre nom, le site vous appartient, et le code vous est livré. Personne ne peut vous le reprendre.",
  },
  {
    icon: MapPin,
    title: "Une fiche Google Business soignée",
    text: "Je vous aide à créer ou à améliorer votre fiche : services, zones desservies, photos, et la demande d'avis à vos clients.",
  },
  {
    icon: Search,
    title: "Être trouvé près de chez vous",
    text: "Des pages pensées pour les recherches locales en Haute-Savoie, avec des textes clairs et un site rapide sur mobile.",
  },
  {
    icon: Wrench,
    title: "Une maintenance simple",
    text: "Vous me demandez une modification par message, je m'en occupe. Des packs de support existent si vous voulez être accompagné.",
  },
];

export function LocalVisibilitySection() {
  return (
    <section aria-labelledby="visibilite-locale">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4c2a8a]">
          Visibilité locale
        </p>
        <h2
          id="visibilite-locale"
          className="mx-auto mt-2 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-[#1e1236] sm:text-4xl"
        >
          Vos clients vous trouvent, près de chez vous
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4a3f63]">
          Vous êtes artisan, commerçant ou à la tête d&apos;une petite
          entreprise en Haute-Savoie ? Voici ce que je mets en place pour que
          votre activité soit visible, et que vous restiez maître de votre
          site.
        </p>
      </div>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {points.map(({ icon: Icon, title, text }) => (
          <li
            key={title}
            className="flex h-full flex-col rounded-2xl border border-[#eadff5] bg-white p-6 shadow-sm shadow-[#2b165914]"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#efe7fb] text-[#5b2ea6]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-base font-semibold leading-snug text-[#1e1236]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#4a3f63]">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
