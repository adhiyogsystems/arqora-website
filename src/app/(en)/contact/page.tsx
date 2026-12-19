import { contactMeta, ContactView } from "@/views/ContactViews";

export const metadata = contactMeta("en");

type Props = { searchParams: Promise<{ service?: string; idea?: string }> };

export default async function Page({ searchParams }: Props) {
  const sp = await searchParams;
  return <ContactView lang="en" service={sp.service} idea={sp.idea} />;
}
