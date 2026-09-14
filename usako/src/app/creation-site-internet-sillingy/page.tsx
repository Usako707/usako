import { LocalLanding } from "@/app/_components/local/LocalLanding";
import { sillingyLanding } from "@/app/_content/local";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: sillingyLanding.title,
  description: sillingyLanding.description,
  path: sillingyLanding.path,
});

export default function CreationSiteInternetSillingyPage() {
  return <LocalLanding content={sillingyLanding} />;
}
