import { AspectView, aspectMeta } from "@/views/AspectView";

export const metadata = aspectMeta("de", "advise");

export default function Page() {
  return <AspectView lang="de" slug="advise" />;
}
