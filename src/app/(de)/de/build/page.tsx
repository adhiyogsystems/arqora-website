import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("de", "build");

export default function Page() {
  return <AspectView lang="de" slug="build" />;
}
