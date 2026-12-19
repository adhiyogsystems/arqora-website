import { aboutMeta, AboutView } from "@/views/CompanyViews";

export const metadata = aboutMeta("en");

export default function Page() {
  return <AboutView lang="en" />;
}
