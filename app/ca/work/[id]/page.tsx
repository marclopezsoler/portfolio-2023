import { projectMetadata } from "@/app/_data/metadata";

import works from "@/app/_data/data";

import WorkDetailPage from "@/app/work/[id]/WorkDetailPage";

export const dynamic = "force-static";

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return works.map((work) => ({ id: work.id }));
}

export function generateMetadata({ params }: PageProps) {
  return projectMetadata("ca", params.id);
}

export default function Page({ params }: PageProps) {
  return <WorkDetailPage params={params} />;
}
