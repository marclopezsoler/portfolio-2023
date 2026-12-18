import { pageMetadata } from "../_data/metadata";

import ContactPage from "./ContactPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("en", "contact", "/contact");

export default function Page() {
  return <ContactPage />;
}
