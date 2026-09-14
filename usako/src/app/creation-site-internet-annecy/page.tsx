import { LocalLanding } from "@/app/_components/local/LocalLanding";
import { annecyLanding } from "@/app/_content/local";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: annecyLanding.title,
  description: annecyLanding.description,
  path: annecyLanding.path,
});

export default function CreationSiteInternetAnnecyPage() {
  return <LocalLanding content={annecyLanding} />;
}
