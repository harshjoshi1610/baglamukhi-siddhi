import { ChevronDown } from "lucide-react";

/**
 * The round arrow on the right of every FAQ question. Put it inside the
 * <summary> of a <details className="group">; it turns over when the answer opens.
 */
export default function FaqChevron() {
  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-haldi-soft text-kumkum transition-transform duration-200 group-open:rotate-180"
    >
      <ChevronDown size={22} strokeWidth={2.5} />
    </span>
  );
}