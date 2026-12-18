import { hospitalMeta, HospitalView } from "@/views/ProductView";

export const metadata = hospitalMeta("en");

export default function Page() {
  return <HospitalView lang="en" />;
}
