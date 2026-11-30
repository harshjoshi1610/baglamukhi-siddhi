import { pageMetadata } from "../../lib/site-url";

export const metadata = pageMetadata(
  "/terms-and-conditions",
  "Service Terms | Baglamukhi Hawan Guruji",
  "Read the terms for Hawan and Puja enquiries, booking confirmation, participation and other arrangements with the independent practice.",
);

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
