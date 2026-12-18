import { pageMetadata } from "../../_data/metadata";

import ContactPage from "../../contact/ContactPage";

export const dynamic = "force-static";

export const metadata = pageMetadata("ca", "contact", "/contact");

export default function Page() {
  return <ContactPage />;
}
