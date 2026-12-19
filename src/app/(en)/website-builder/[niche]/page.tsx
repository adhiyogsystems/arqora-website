import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { builderNicheMeta, builderSlugs, BuilderView } from "@/views/BuilderView";

type Props = { params: Promise<{ niche: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => builderSlugs().map((niche) => ({ niche }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return builderNicheMeta("en", (await params).niche);
}

export default async function Page({ params }: Props) {
  const { niche } = await params;
  if (!builderSlugs().includes(niche)) notFound();
  return <BuilderView lang="en" slug={niche} />;
}
