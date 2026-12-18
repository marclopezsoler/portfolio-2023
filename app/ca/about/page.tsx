import { pageMetadata } from "../../_data/metadata";

import AboutPage from "../../about/AboutPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("ca", "about", "/about");

export default function Page() {
  return <AboutPage />;
}
