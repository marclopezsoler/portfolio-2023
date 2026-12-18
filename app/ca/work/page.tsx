import { pageMetadata } from "../../_data/metadata";

import WorkPage from "../../work/WorkPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("ca", "work", "/work");

export default function Page() {
  return <WorkPage />;
}
