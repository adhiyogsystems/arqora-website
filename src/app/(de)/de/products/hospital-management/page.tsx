import { hospitalMeta, HospitalView } from "@/views/ProductView";

export const metadata = hospitalMeta("de");

export default function Page() {
  return <HospitalView lang="de" />;
}
