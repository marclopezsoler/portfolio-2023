import { pageMetadata } from "../_data/metadata";

import HomePage from "../HomePage";

export const dynamic = "force-static";

export const metadata = pageMetadata("ca", "home", "/");

export default function Page() {
  return <HomePage />;
}
