import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("en", "grow");

export default function Page() {
  return <AspectView lang="en" slug="grow" />;
}
