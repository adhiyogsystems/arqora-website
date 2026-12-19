import { ServicesView, servicesMeta } from "@/views/ServicesViews";

export const metadata = servicesMeta("de");

export default function Page() {
  return <ServicesView lang="de" />;
}
