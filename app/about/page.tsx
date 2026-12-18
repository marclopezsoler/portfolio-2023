import { pageMetadata } from "../_data/metadata";

import AboutPage from "./AboutPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("en", "about", "/about");

export default function Page() {
  return <AboutPage />;
}
