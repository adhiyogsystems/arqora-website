import { aboutMeta, AboutView } from "@/views/CompanyViews";

export const metadata = aboutMeta("de");

export default function Page() {
  return <AboutView lang="de" />;
}
