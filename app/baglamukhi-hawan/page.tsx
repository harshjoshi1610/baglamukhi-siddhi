import { HAWAN_PATH } from "../../lib/site";
import { pageMetadata } from "../../lib/site-url";
import { hawanStructuredData } from "../../lib/structured-data";
import JsonLd from "../components/JsonLd";
import HawanContent from "./HawanContent";

export const metadata = pageMetadata(
  HAWAN_PATH,
  "Maa Baglamukhi Hawan in Nalkheda | Book Your Hawan",
  "Learn what to expect at Maa Baglamukhi Hawan in Nalkheda, how to confirm dakshina and arrangements, and how to enquire with Acharya Aashutosh Joshi.",
);

export default function HawanPage() {
  return (
    <>
      <JsonLd data={hawanStructuredData} />
      <HawanContent />
    </>
  );
}
