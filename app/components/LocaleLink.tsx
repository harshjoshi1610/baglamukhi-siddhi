"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { isUnlocalizedPath } from "../../lib/i18n";
import { useLanguage } from "../context/LanguageContext";

/**
 * Drop-in replacement for next/link on public pages. Internal links on a Hindi
 * page automatically point to the Hindi version ("/about" → "/hi/about").
 */
export default function LocaleLink({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { href: localize } = useLanguage();
  const target = typeof href === "string" && href.startsWith("/") && !isUnlocalizedPath(href) ? localize(href) : href;
  return <NextLink href={target} {...props} />;
}
