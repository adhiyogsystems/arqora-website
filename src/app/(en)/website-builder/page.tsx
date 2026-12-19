import { builderMeta, BuilderView } from "@/views/BuilderView";

export const metadata = builderMeta("en");

export default function Page() {
  return <BuilderView lang="en" />;
}
