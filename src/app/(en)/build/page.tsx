import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("en", "build");

export default function Page() {
  return <AspectView lang="en" slug="build" />;
}
