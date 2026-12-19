import { workMeta, WorkView } from "@/views/CompanyViews";

export const metadata = workMeta("de");

export default function Page() {
  return <WorkView lang="de" />;
}
