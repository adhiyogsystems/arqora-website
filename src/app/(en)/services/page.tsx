import { ServicesView, servicesMeta } from "@/views/ServicesViews";

export const metadata = servicesMeta("en");

export default function Page() {
  return <ServicesView lang="en" />;
}
