import { pageMetadata } from "../../lib/site-url";

export const metadata = pageMetadata(
  "/about",
  "Acharya Aashutosh Joshi | Baglamukhi Hawan Guruji",
  "Meet Acharya Aashutosh Joshi, learn how his independent Hawan service works, and find separate information for visiting Maa Baglamukhi Temple in Nalkheda.",
);

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
