import { pageMetadata } from "../_data/metadata";

import WorkPage from "./WorkPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("en", "work", "/work");

export default function Page() {
  return <WorkPage />;
}
