import { pageMetadata } from "../../lib/site-url";

export const metadata = pageMetadata(
  "/reviews",
  "Devotee Experiences | Baglamukhi Hawan Guruji",
  "Read published experiences shared by devotees about Hawan, Puja and Anushthan with Acharya Aashutosh Joshi.",
);

export default function ReviewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
