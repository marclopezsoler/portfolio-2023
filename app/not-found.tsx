import type { Metadata } from "next";

import NotFoundPage from "./components/NotFoundPage";

export const metadata: Metadata = {
  title: "404 | marc lópez",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundPage />;
}
