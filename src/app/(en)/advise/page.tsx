import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("en", "advise");

export default function Page() {
  return <AspectView lang="en" slug="advise" />;
}
