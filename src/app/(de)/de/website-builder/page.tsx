import { builderMeta, BuilderView } from "@/views/BuilderView";

export const metadata = builderMeta("de");

export default function Page() {
  return <BuilderView lang="de" />;
}
