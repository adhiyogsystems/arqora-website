import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("en", "ai");

export default function Page() {
  return <AspectView lang="en" slug="ai" />;
}
