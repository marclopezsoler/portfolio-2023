import { pageMetadata } from "../../_data/metadata";

import AboutPage from "../../about/AboutPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("es", "about", "/about");

export default function Page() {
  return <AboutPage />;
}
