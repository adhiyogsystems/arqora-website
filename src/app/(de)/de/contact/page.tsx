import { contactMeta, ContactView } from "@/views/ContactViews";

export const metadata = contactMeta("de");

type Props = { searchParams: Promise<{ service?: string; idea?: string }> };

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  return <ContactView lang="de" service={sp.service} idea={sp.idea} />;
}
