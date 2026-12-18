import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("de", "grow");

export default function Page() {
  return <AspectView lang="de" slug="grow" />;
}
